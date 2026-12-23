---
description: Move the Test Workflow execution history and numbering of a standalone agent from MongoDB to PostgreSQL with the convert job, which is required because the agent no longer runs on MongoDB, with the switchover steps, the upgrade guard, Helm values, flags and troubleshooting.
---

# Migrating the Standalone Agent from MongoDB to PostgreSQL

MongoDB is no longer supported for the standalone agent: starting with Runner Helm chart `v3.0.0`,
the agent stores its data in PostgreSQL only. An agent configured with only a MongoDB
connection string exits at startup, and the `testkube` chart installs PostgreSQL by default.
An installation that still runs on MongoDB has to move its data to PostgreSQL before it can
upgrade.

Pointing the agent at PostgreSQL does not carry the data across: the new database starts
empty, so `testkube get testworkflowexecution` stops returning any past Test Workflow
execution, and execution numbering restarts at 1 and collides with the names of executions you
already have. The `convert` tool moves that data. It is a one-shot job that the chart runs
during the cutover, and it also runs as a container against the two databases directly.

:::note
This page covers the **standalone agent** and its `testkube` chart. To migrate an on-prem
Control Plane, use the separate control-plane utility described in
[Mongo to Postgres Migration (Control Plane)](/articles/convert). It migrates organizations,
environments and credentials, none of which exist in a standalone agent. The Control Plane still
supports MongoDB.
:::

## What the tool migrates

Only two MongoDB collections hold data worth moving.

| Source collection     | Destination                                     | Contents                         |
| --------------------- | ----------------------------------------------- | -------------------------------- |
| `testworkflowresults` | `test_workflow_executions` and its child tables | Test Workflow execution history  |
| `sequences`           | `execution_sequences`                           | Per-workflow execution numbering |

Everything else is deliberately out of scope, because MongoDB never held it:

- **Execution logs, output and artifacts** live in object storage, not the database. Only the
  references travel with the execution, so keep your MinIO or S3 configuration unchanged
  through the cutover, or migrated executions will point at storage that is no longer there.
- **Test Workflow and Template definitions** are Kubernetes custom resources.
- **Cluster configuration**, including the cluster ID and telemetry settings, lives in a ConfigMap.
- **The leader-election lease** has a one-minute lifetime and is reacquired on startup.

## The upgrade guard

When you upgrade a release whose agent still runs on MongoDB, the chart stops the upgrade
instead of starting the agent on an empty PostgreSQL. With the new defaults
(`mongodb.enabled: false`), that upgrade would also uninstall the bundled MongoDB that holds
the data. The guard:

- Fails an upgrade of a release whose agent still runs on MongoDB, unless the upgrade stops the
  agent (`testkube-api.replicaCount=0` with autoscaling off), which is step 1 below.
- Fails an upgrade that would uninstall the bundled MongoDB (`mongodb.enabled=false`) while the
  agent still runs on it or the convert job is enabled.

The error message, and the notes `helm upgrade` prints while MongoDB is still deployed, list
the steps below with your release name and namespace filled in.

:::warning Argo CD, `helm template` and dry runs
The guard reads the cluster through Helm's `lookup` function, which returns nothing under
`helm template`, Argo CD and client-side dry runs. There the guard never fires: a release still
on MongoDB renders with the new defaults, the agent starts on an empty PostgreSQL, and Argo CD
prunes the bundled MongoDB. Follow [the same steps in a values file](#the-same-steps-in-a-values-file)
before you sync the new chart version.
:::

## Before you start

- Take a backup of the MongoDB database. The tool only reads from MongoDB, but a backup is
  what lets you retry the cutover from a known state.
- Plan for downtime. The copy runs with the agent stopped, so nothing is written to MongoDB
  while it runs: no execution is submitted, and no cron, trigger or webhook fires. Testkube is
  unavailable from step 1 until step 3 completes, for as long as the copy takes.
- Know roughly how many executions you have. `db.testworkflowresults.countDocuments({})`
  against MongoDB tells you what to expect in the reports below.
- To estimate the copy time without downtime, rehearse it first against a copy of your data, as
  [Running the convert tool outside the cluster](#running-the-convert-tool-outside-the-cluster)
  describes.

The commands below use the release name `testkube` in the namespace `testkube`. Replace
`<your values>` with the values files you install the release with.

## Step 1: Stop the agent and deploy PostgreSQL

Wait until no executions are running. Then stop the agent and deploy PostgreSQL next to
MongoDB. `--wait` holds until PostgreSQL is ready, so the convert job can connect to it:

```bash
helm upgrade testkube kubeshop/testkube -n testkube -f <your values> \
  --set testkube-api.replicaCount=0 --set mongodb.enabled=true \
  --set postgresql.enabled=true --set testkube-api.postgresql.enabled=true \
  --wait --timeout=10m

kubectl wait --for=delete pod -n testkube --timeout=10m \
  -l app.kubernetes.io/name=api-server,app.kubernetes.io/instance=testkube
```

If `testkube-api.autoscaling.enabled` is on, also set it to `false` for steps 1 and 2:
autoscaling ignores `replicaCount`, and the guard does not count the agent as stopped.

## Step 2: Copy the data

With the agent still stopped, run the convert job:

```bash
helm upgrade testkube kubeshop/testkube -n testkube -f <your values> \
  --set testkube-api.replicaCount=0 --set mongodb.enabled=true \
  --set postgresql.enabled=true --set testkube-api.postgresql.enabled=true \
  --set convert.enabled=true

kubectl wait --for=condition=complete job -n testkube --timeout=1h \
  -l app.kubernetes.io/name=testkube-convert,app.kubernetes.io/instance=testkube
```

Raise `--timeout` for a large history. Follow the job with
`kubectl logs -n testkube -l app.kubernetes.io/name=testkube-convert -f`. It reports progress
per batch and prints a summary when it finishes:

```text
Executions: 12000/48000 migrated (12 batches, 0 failed, 0 skipped)
...
======================================================================
EXECUTIONS MIGRATION STATISTICS
======================================================================
Total in source:      48000
Processed:            48000
Failed:               0
Skipped:              0
Batches committed:    5
Signature rows:       192000
Result rows:          48000
Duration:             1m21.043s
Records/second:       592.10
======================================================================
```

To check first what a real run would migrate, add `--set convert.dryRun=true` to the upgrade
above. A dry run reads and converts every document without writing any data, and surfaces any
document it cannot handle. Then run the step again without it.

:::note
A dry run writes no data, but it does create the PostgreSQL database and apply the schema: the
tool has to read its own progress table and count the target rows to report anything.
:::

## Step 3: Start the agent on PostgreSQL

Start the agent, keeping MongoDB until you have checked the data. If you turned
`testkube-api.autoscaling.enabled` off for steps 1 and 2, turn it back on:

```bash
helm upgrade testkube kubeshop/testkube -n testkube -f <your values> \
  --set mongodb.enabled=true \
  --set postgresql.enabled=true --set testkube-api.postgresql.enabled=true
```

Leaving out `convert.enabled` turns the job off, so it does not run again on the next upgrade.

:::warning Keep the PostgreSQL settings in your values files
The `--set` flags above apply to these upgrades only. Before any later upgrade, put the final
settings in the values files you upgrade with: `postgresql.enabled: true`,
`testkube-api.postgresql.enabled: true` and the connection (`testkube-api.postgresql.dsn`, or
`secretName` and `secretKey`), and remove any `enabled: false` an older values file sets for
them. Otherwise an ordinary upgrade from those files can remove the bundled PostgreSQL or leave
the agent without its database connection.
:::

## Step 4: Confirm the cutover

The standalone agent has no dashboard of its own, so confirm from the CLI. The agent is
reading from PostgreSQL by now, so anything it lists came across in the migration.

```bash
# Historical executions, with their statuses and durations.
testkube get testworkflowexecution --limit 10

# One execution in full, including its step tree.
testkube get testworkflowexecution <executionName>
```

Then trigger something. This is the check that tells you the `sequences` collection came
across: the new execution's name should continue the old numbering rather than ending in `-1`.

```bash
testkube run testworkflow <name>
```

To confirm logs, artifacts and JUnit reports resolve (they stayed in object storage, and only
their references were migrated), open an execution in the hosted read-only viewer:

```bash
testkube view <executionName>
```

See [Viewing Open Source Executions](/articles/viewing-oss-executions) for what that page
shows.

## Step 5: Remove MongoDB

Once the data is checked, remove the bundled MongoDB:

```bash
helm upgrade testkube kubeshop/testkube -n testkube -f <your values> \
  --set mongodb.enabled=false \
  --set postgresql.enabled=true --set testkube-api.postgresql.enabled=true
```

Then drop the `mongodb` and `testkube-api.mongodb` settings from your values, and keep the
PostgreSQL settings there, as step 3 describes. The agent ignores
`testkube-api.mongodb`; only the convert job reads it.

## The same steps in a values file

For Argo CD or any other GitOps tool, apply the steps as values changes and sync after each
one. Wait for each step to finish before the next one, as the commands above do.

```yaml title="values.yaml (steps 1 and 2)"
mongodb:
  enabled: true # keep the bundled MongoDB until step 5

postgresql:
  enabled: true

testkube-api:
  replicaCount: 0 # the agent stays stopped until step 3
  postgresql:
    enabled: true
    dsn: "postgresql://<USER>:<PASSWORD>@testkube-postgresql:5432/backend?sslmode=disable"

convert:
  enabled: true # step 2 only; leave it out in step 1
```

In step 3, remove `testkube-api.replicaCount` and `convert.enabled`, and keep the PostgreSQL
settings. In step 5, set `mongodb.enabled: false`.

## External databases

- **External MongoDB:** leave `mongodb.enabled` off and set `testkube-api.mongodb.dsn` (or
  `testkube-api.mongodb.secretName` and `secretKey`). The convert job reads its source from
  there. For TLS, see [MongoDB administration][mongo-admin].
- **External PostgreSQL:** leave `postgresql.enabled` off and set
  `testkube-api.postgresql.dsn` (or `testkube-api.postgresql.secretName` and `secretKey`).

The guard still applies to the agent: an upgrade fails until it stops the agent.

## Releases installed from the `testkube-api` chart

A release installed from the `testkube-api` chart directly, not through the `testkube` chart,
has no convert job, so it runs the convert tool as a pod. The same guard stops an upgrade that
would switch its agent from MongoDB to PostgreSQL unless the upgrade stops the agent
(`replicaCount=0` with `autoscaling.enabled=false`: with autoscaling on, the chart leaves the
replica count to the autoscaler, so `replicaCount=0` does not stop the agent):

1. Wait until no executions are running, then stop the agent and set the PostgreSQL connection:

   ```bash
   helm upgrade testkube kubeshop/testkube-api -n testkube -f <your values> \
     --set replicaCount=0 --set autoscaling.enabled=false --set postgresql.enabled=true \
     --set postgresql.dsn=<PostgreSQL DSN> --wait --timeout=10m

   kubectl wait --for=delete pod -n testkube --timeout=10m \
     -l app.kubernetes.io/name=testkube-api,app.kubernetes.io/instance=testkube
   ```

   `--wait` can return while the old agent pods are still terminating, so wait until they are
   deleted before you copy: an agent that still writes to MongoDB during the copy loses those
   records. If you set `nameOverride`, use it in place of `testkube-api` in the label.

2. Copy the data with the convert tool, with the agent stopped. It exits 0 once every record is copied and verified,
   and a second run resumes where the first stopped:

   ```bash
   kubectl run testkube-convert -n testkube --rm -i --restart=Never \
     --image=docker.io/kubeshop/testkube-convert:<version> \
     --env=API_MONGO_DSN=<MongoDB DSN> --env=API_POSTGRES_DSN=<PostgreSQL DSN>
   ```

   The connection strings are visible in the pod spec while it runs. The
   [flags](#command-line-flags) list the tool's other settings.

3. Start the agent. If autoscaling was on, set `autoscaling.enabled=true` again:

   ```bash
   helm upgrade testkube kubeshop/testkube-api -n testkube -f <your values> \
     --set postgresql.enabled=true --set postgresql.dsn=<PostgreSQL DSN>
   ```

   Then put `postgresql.enabled: true` and `postgresql.dsn` (or `postgresql.secretName` and
   `postgresql.secretKey`) in the values files you upgrade with, and remove any
   `postgresql.enabled: false` they set, so a later upgrade keeps the agent on PostgreSQL.

## Running the convert tool outside the cluster

The same tool runs outside the cluster, which is useful for rehearsing a cutover against a
copy of your data, without downtime.

```bash
kubectl port-forward -n testkube svc/testkube-mongodb 27017:27017 &
kubectl port-forward -n testkube svc/testkube-postgresql 5432:5432 &

docker run --rm --network host \
  docker.io/kubeshop/testkube-convert:<version> \
  --mongo-dsn mongodb://localhost:27017 \
  --mongo-db testkube \
  --postgres-dsn 'postgresql://<USER>:<PASSWORD>@localhost:5432/backend?sslmode=disable' \
  --dry-run
```

Drop `--dry-run` to migrate. Every flag also reads from an environment variable, so the job
and the CLI can be configured the same way.

## Re-running, resuming and starting over

The tool is built to be run more than once.

- **Interrupted runs resume.** Each batch commits its data and its progress in the same
  transaction, so a job that is killed mid-run continues from the last committed batch instead
  of starting over or writing anything twice. The job's `backoffLimit` exists for this reason.
- **Finished runs are cheap to repeat.** A second run copies only two kinds of executions: those
  created since the last run, and those that were unfinished when copied and have finished in
  MongoDB since. An execution still unfinished in MongoDB is left alone, so a run after the
  cutover does not overwrite what the agent has written to PostgreSQL.
- **Execution numbering never moves backwards.** Counters are merged, not overwritten, so
  re-running cannot hand an old number to a new execution.
- **Starting over is explicit.** `--reset` discards everything already migrated and runs from
  the beginning. It refuses to proceed without `--yes`. The job has no Helm value for it, so
  pass it through `convert.extraEnv`:

  ```yaml title="values.yaml"
  convert:
    extraEnv:
      - name: CONVERT_RESET
        value: "true"
      - name: CONVERT_RESET_CONFIRMED
        value: "true"
  ```

## Configuration reference

### Helm values

| Value                             | Default              | Description                                                                    |
| --------------------------------- | -------------------- | ------------------------------------------------------------------------------ |
| `convert.enabled`                 | `false`              | Run the conversion job                                                         |
| `convert.mongoDatabase`           | `testkube`           | MongoDB database to read from                                                  |
| `convert.batchSize`               | `10000`              | Executions committed per transaction                                           |
| `convert.readBatchSize`           | `1000`               | MongoDB cursor batch size                                                      |
| `convert.dryRun`                  | `false`              | Convert everything but write no data                                           |
| `convert.skipErrors`              | `false`              | Continue past documents that cannot be migrated                                |
| `convert.verify`                  | `true`               | Compare source and target counts afterwards                                    |
| `convert.skip`                    | `[]`                 | Tasks to leave out: `executions`, `sequences`                                  |
| `convert.backoffLimit`            | `3`                  | Retries. A retry resumes from the checkpoint                                   |
| `convert.ttlSecondsAfterFinished` | `""`                 | Delete the finished job after this many seconds; empty keeps it for inspection |
| `convert.resources`               | 200m CPU / 256Mi–1Gi | Requests and limits                                                            |

The job also accepts the usual `image`, `annotations`, `podAnnotations`, `serviceAccountName`,
`podSecurityContext`, `containerSecurityContext`, `nodeSelector`, `affinity`, `tolerations` and
`extraEnv` settings. It reads the MongoDB connection from `testkube-api.mongodb` and the
PostgreSQL connection from `testkube-api.postgresql`.

### Command-line flags

| Flag                 | Environment variable          | Default    | Description                                         |
| -------------------- | ----------------------------- | ---------- | --------------------------------------------------- |
| `--mongo-dsn`        | `API_MONGO_DSN`               | —          | MongoDB connection string to read from (required)   |
| `--mongo-db`         | `API_MONGO_DB`                | `testkube` | MongoDB database name                               |
| `--mongo-db-type`    | `API_MONGO_DB_TYPE`           | `mongo`    | `mongo` or `docdb`                                  |
| `--mongo-allow-tls`  | `API_MONGO_ALLOW_TLS`         | `false`    | Enable TLS to MongoDB                               |
| `--postgres-dsn`     | `API_POSTGRES_DSN`            | —          | PostgreSQL connection string to write to (required) |
| `--batch-size`       | `CONVERT_BATCH_SIZE`          | `10000`    | Executions committed per transaction                |
| `--read-batch-size`  | `CONVERT_READ_BATCH_SIZE`     | `1000`     | MongoDB cursor batch size                           |
| `--dry-run`          | `CONVERT_DRY_RUN`             | `false`    | Convert everything but write no data                |
| `--reset`            | `CONVERT_RESET`               | `false`    | Discard migrated data and start over; needs `--yes` |
| `--skip`             | `CONVERT_SKIP`                | —          | Tasks to leave out: `executions`, `sequences`       |
| `--skip-errors`      | `CONVERT_SKIP_ERRORS`         | `false`    | Continue past documents that cannot be migrated     |
| `--verify`           | `CONVERT_VERIFY`              | `true`     | Compare source and target counts afterwards         |
| `--skip-db-creation` | `SKIP_DB_CREATION`            | `false`    | Assume the PostgreSQL database already exists       |
| `--skip-migrations`  | `DISABLE_POSTGRES_MIGRATIONS` | `false`    | Do not apply the schema first                       |

For TLS to MongoDB, mount the certificate secret into the job and pass
`--mongo-ssl-client-cert-file`, `--mongo-ssl-client-cert-password` and `--mongo-ssl-ca-file`.
See [MongoDB administration][mongo-admin] for the secret layout.

## Troubleshooting

**The upgrade fails with "Testkube database guard".** The release's agent still runs on
MongoDB, or the upgrade would remove the bundled MongoDB before the data is copied. Follow the
steps in the message, which are the steps on this page.

**The agent exits at startup saying MongoDB is no longer supported.** It has only a MongoDB
connection string, from an older values file or from `extraEnvVars`. Set the PostgreSQL
connection and move the data as this page describes. When both connection strings are set, the
agent uses PostgreSQL and ignores the MongoDB one, with a warning.

**The job exits non-zero but the summary looks complete.** Verification compares MongoDB
against PostgreSQL and reports a mismatch as a warning plus a non-zero exit, so the report
still prints. Read the `VERIFY:` lines at the end of the log.

**Documents fail to convert.** By default the run stops at the first document it cannot
migrate, so you never end up with a partial migration you believe is complete. The log names
the document and the reason. Once you have decided those executions are expendable,
`skipErrors` continues past them; they are counted, reported, and stepped over on later runs.
The exception is an execution that was copied unfinished and cannot be copied again once it
finishes: its earlier copy stays in PostgreSQL, the summary reports `Recopy failed`, and the
job exits non-zero on every run until the document is fixed.

**The job runs again after the cutover.** The job is not a Helm hook, so it only runs when
`convert.enabled` is `true`. Leave it out once the migration is done.

**Nothing happens when the job runs a second time.** That is the expected outcome of a
completed migration. To reload from scratch, see
[Re-running, resuming and starting over](#re-running-resuming-and-starting-over).

## Related topics

- [The Testkube Agent](/articles/install/standalone-agent#database)
- [MongoDB administration](/articles/mongodb-administration)
- [Mongo to Postgres Migration](/articles/convert): the control-plane equivalent
- [Upgrade and Uninstall](/articles/upgrade-uninstall)

[mongo-admin]: /articles/mongodb-administration
