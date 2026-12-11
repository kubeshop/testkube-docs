---
description: Put a Testkube Control Plane or a single Runner into cordon or read-only maintenance mode with the CLI or Helm, see what each mode stops, and use them to move a Control Plane with almost no downtime.
---

# Maintenance Modes

Maintenance modes let you stop new work in Testkube without stopping Testkube itself. Use them
to upgrade or move a Control Plane, to take a Runner out of rotation, or to keep a copy of a
Control Plane open for inspection while nothing changes in it.

There are three modes, from least to most restrictive:

| Mode        | New executions, cron schedules, triggers and webhooks | Running executions                            | Reads and dashboard | Other changes |
| ----------- | ----------------------------------------------------- | --------------------------------------------- | ------------------- | ------------- |
| `none`      | Run                                                   | Run                                           | Work                | Allowed       |
| `cordon`    | Stopped                                               | Finish, and keep reporting logs and artifacts | Work                | Allowed       |
| `read-only` | Stopped                                               | Their reports are refused                     | Work                | Refused       |

You can set a mode on the whole Control Plane, or on one Runner. A Runner obeys the stricter of
the two.

:::info
Maintenance modes need a Control Plane on a release that supports them, and Runners on one too
for what a Runner does on its own. An older Runner ignores the modes, and the Control Plane
enforces only its own side:

- In `cordon` or `read-only`, set on the Control Plane or on the Runner, it hands the Runner no
  new executions.
- In Control Plane `cordon` or `read-only`, it refuses the executions that the Runner's own
  triggers and cron schedules ask for.
- Only in Control Plane `read-only` does it refuse the Runner's writes. In `cordon` it accepts
  them, because running executions report through them, and it treats a Runner set to
  `read-only` on its own like a cordoned one.

So an older Runner keeps delivering its webhooks, and outside Control Plane `read-only` it keeps
writing its GitOps sync, cluster resource inventory and webhook delivery results. An older
Control Plane answers the CLI commands below with _the Control Plane does not support
maintenance mode_.
:::

## What each mode does

### Cordon

Cordon stops everything that starts new work, and lets the work already in progress finish:

- No new executions start: running a Workflow from the dashboard, the CLI or the API returns
  `503 Service Unavailable` with the `maintenance-mode` error code.
- Cron schedules, Test Triggers and webhooks do not fire.
- Queued executions stay queued. They start when the mode returns to `none`, and the time spent
  in maintenance does not count toward their queue timeout.
- Running executions finish normally. They keep sending status, logs, artifacts and results, and
  you can still pause, resume, cancel or abort them.
- Everything else, including editing Workflows and managing users, keeps working.

### Read-only

Read-only is cordon, plus the Control Plane writes nothing:

- The dashboard, the CLI and the API serve every read.
- Every change is refused with `503 Service Unavailable` and the `maintenance-mode` error code.
  This includes creating or editing Workflows, Templates, Environments, Runners, credentials,
  members and API tokens.
- Users who already exist can sign in. A user signing in for the first time is refused until the
  maintenance ends, because creating the user would be a write.
- A few reads that would write as a side effect are refused too: reading a Runner's secret key
  (it records an audit event), listing the repositories of a Git connection, and the GitHub and
  MCP OAuth callbacks.
- Bookkeeping writes are skipped: the last activity of users and API tokens, the access time of
  Runners and credentials, and execution events.
- The Control Plane stops timing out stalled executions, and its cron scheduler gives up its
  leader lease. It takes the lease again when read-only ends.

:::warning
In read-only the Control Plane also refuses the status, log and artifact reports of executions
that are still running. Put the Control Plane in `cordon` first, wait for running executions to
finish, and only then switch to `read-only`.
:::

### Runner modes

A mode set on one Runner applies to that Runner only:

- In `cordon` or `read-only`, the Control Plane hands the Runner no new executions, and the
  Runner fires no cron schedules, triggers or webhooks of its own. Executions that any other
  Runner can take start there instead. Executions that only this Runner can take, because
  their target names it by ID, stay queued and do not expire while it is in maintenance.
- In `read-only`, an upgraded Runner also stops writing to the Control Plane: GitOps sync from
  Kubernetes, the cluster resource inventory and webhook delivery results. The Runner does this
  itself: the Control Plane treats a Runner set to `read-only` like a cordoned one, and refuses
  writes only when the whole Control Plane is `read-only`.

A Runner's effective mode is the stricter of the Control Plane mode and its own. A Control Plane
in `read-only` makes every Runner `read-only`, whatever is set on the Runner.

## Set the Control Plane mode

The Control Plane mode is the stricter of two settings:

- the **floor**, set with Helm when the Control Plane starts; and
- the **override**, set at runtime with the CLI.

The CLI can raise the mode above the floor and bring it back down to the floor, but never below
it.

### With the CLI

Setting the Control Plane mode needs a **super admin**: a user whose `super_admin` flag is set
in the Control Plane database. Organization owners and admins cannot set it.

:::tip Make a user a super admin
No API, CLI command or Helm value sets the flag. Set it in the Control Plane's PostgreSQL
database, after the user has signed in to Testkube at least once (the first sign-in creates
their row):

```sql
UPDATE users SET super_admin = true WHERE primary_email = 'admin@example.com';
```

Set it back to `false` the same way when the maintenance is over.
:::

Log the CLI in to the Control Plane as that user, then set the mode:

```bash
testkube set maintenance-mode cordon
```

The command asks for confirmation; add `--yes` to skip it. Use `none`, `cordon` or `read-only`.

To see the current state:

```bash
testkube get maintenance-mode
```

```text
Control Plane:   cordon
  Started with:  none
  Set by CLI:    cordon
  Last change:   02 Dec 26 10:15 +0000 by admin@example.com
Runners:         none in maintenance
```

Any signed-in user can read the mode. Add `-o json` or `-o yaml` for structured output.

If the Control Plane was started with a higher floor than the mode you set, the command warns
that the Control Plane stays in the floor mode.

### With Helm

Set `global.maintenanceMode` in the values of the `testkube-enterprise` chart:

```yaml title="values.yaml"
global:
  maintenanceMode: read-only
```

The chart passes it as `MAINTENANCE_MODE` to the API, the Worker Service and the Git provider
onboarding worker, which all create executions. Empty means `none`.

The floor holds from the first request after the Control Plane starts, so use it to start a
Control Plane that must take no new work and no changes from users and Runners, such as one
whose database replication is still filling.

The floor does not make the Control Plane safe on a database that rejects writes, such as a
read-only replica. In `read-only` some background jobs still write (see [Limits](#limits)), and
their writes fail there. Start the Control Plane on a writable database, and stop those jobs or
exclude what they write from the replication.

## Set a Runner's mode

Organization admins set a Runner's mode with `testkube update runner`:

```bash
testkube update runner my-runner --maintenance-mode cordon
```

Set it back to `none` to bring the Runner back:

```bash
testkube update runner my-runner --maintenance-mode none
```

`testkube get runner` shows a `MAINTENANCE` column, and `testkube get maintenance-mode` lists
every Runner whose mode is not `none`.

## How fast a change takes effect

- **Control Plane:** each replica of the API reads the modes from the database at most every 2
  seconds, so all replicas follow a change within a few seconds.
- **Runners:** a Runner asks the Control Plane for its modes every 15 seconds. Change the
  interval with `MAINTENANCE_POLL_INTERVAL` on the Runner. For a Runner installed with the
  `testkube-runner` chart:

  ```yaml title="values.yaml"
  pod:
    extraEnvVars:
      - name: MAINTENANCE_POLL_INTERVAL
        value: "5s"
  ```

  For the full `testkube` chart:

  ```yaml title="values.yaml"
  testkube-api:
    extraEnvVars:
      - name: MAINTENANCE_POLL_INTERVAL
        value: "5s"
  ```

  The Control Plane enforces the modes on its side straight away, so a Runner that has not
  polled yet is still handed no new executions.

If a Runner cannot reach the Control Plane, it keeps the last mode it read.

## Move a Control Plane with almost no downtime

Maintenance modes are designed for moving a Control Plane to a new cluster or account while its
users keep reading results. A typical sequence:

1. **Replicate the data.** Set up one-way replication of PostgreSQL and the object storage
   bucket from the old Control Plane to the new one. Exclude the `maintenance_modes` table from
   the replication (with PostgreSQL logical replication, leave it out of the publication), so
   each Control Plane keeps its own mode.
2. **Use the same credentials master password.** Replication copies the encrypted data, but not
   the master password that decrypts it: `global.credentials.masterPassword`, which the chart
   passes as `CREDENTIALS_MASTER_PASSWORD`. The Control Plane uses it to decrypt Secret
   credentials, to validate Runner secret keys and to sign execution tokens. Give the new
   Control Plane the same value as the old one, for example by copying its Kubernetes Secret,
   before you start it. With a different password, the copied credentials cannot be read and the
   existing Runners cannot connect. See
   [Master Password for Encryption](/articles/install/advanced-install#master-password-for-encryption).
3. **Start the new Control Plane read-only.** Install it with
   `global.maintenanceMode: read-only`. Its users and dashboards work against the replicated
   data, users and Runners change nothing, and it neither runs executions nor fires cron
   schedules. Some background jobs still write (see [Limits](#limits)). Check the dashboards,
   results and artifacts.
4. **Cordon the old Control Plane.** Run `testkube set maintenance-mode cordon` against it. New
   executions, cron schedules, triggers and webhooks stop, and running executions finish and
   report. Queued executions stay queued.
5. **Wait for running executions to finish.**
6. **Make the old Control Plane read-only.** Run `testkube set maintenance-mode read-only`
   against it. Cordon still accepts changes, such as editing a Workflow or a credential, so a user
   who reaches the old address during the switch could save a change after the last
   replication and lose it. In read-only the old Control Plane refuses every change and keeps
   serving reads.
7. **Wait for the replication to catch up, then switch.** Point DNS, or the Runners and Agents,
   at the new Control Plane. The queued executions are in the replicated database and wait
   there. Runners pick up the new Control Plane's mode on their next poll.
8. **Stop the old Control Plane.** Once nothing reaches it, scale its deployments down. This
   stops the background jobs that read-only does not stop, such as data retention, usage
   reporting and token cleanup, so nothing more is written on the old side.
9. **Open the new Control Plane.** Let the replication catch up a last time, so it carries what
   those jobs wrote, then stop it. Remove `global.maintenanceMode` from the new Control Plane's
   values and upgrade the release. Make sure the CLI override is `none` too
   (`testkube get maintenance-mode`). Queued executions start, and cron schedules and triggers
   resume.

Keep the old Control Plane stopped, or in `read-only`, until you have retired it.

## Limits

- **Background jobs on a replica.** Read-only does not stop every background job: data
  retention, usage reporting and token cleanup still run. On a Control Plane whose database is a
  writable replica, stop these jobs or exclude what they write from the replication.
- **MongoDB.** A Control Plane on MongoDB cannot store the CLI override, so
  `testkube set maintenance-mode` fails there. Use the Helm floor instead.
- **Queue timeouts across restarts.** A Control Plane replica keeps the time it spent in
  maintenance in memory. After a restart, a queued execution's time in the queue is measured from
  when it was queued again, maintenance included.
- **Runner targets.** A Runner in maintenance holds the queued executions that name it by ID.
  Executions that select Runners by name or by labels can still expire while their only matching
  Runner is in maintenance.
