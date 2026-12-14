---
description: Define Quality Gates that judge the latest Test Workflow Executions of a release, pull request or other subject, with manual approvals, waivers and holds, and manage them in the Dashboard, the CLI, the REST API, the MCP server or GitOps.
---

# Quality Gates

A Quality Gate is a policy that judges Test Workflow Executions that have already run and gives one verdict for each
subject, such as a release or a pull request. Use it to answer questions such as "Is release 2.1 ready to ship?" from the
results Testkube already has, instead of rerunning tests or reading through Executions by hand.

A gate doesn't run anything. It reads the latest finished Execution of each Test Workflow it checks, adds the decisions people
made (approvals, waivers and holds), and keeps a verdict that your pipeline, your team or an AI Agent can read.

:::info Preview
Quality Gates are a preview feature, so their behavior and fields may still change. They are on by default in Testkube Cloud.
On a self-hosted Control Plane they are off by default: turn them on with the `global.features.qualityGates` Helm value, and run
the Control Plane on PostgreSQL (see [Enabling Quality Gates On-Prem](#enabling-quality-gates-on-prem)).
:::

## How a Quality Gate Works

| Term            | What it is                                                                                                                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Gate**        | The policy: what it judges (its subject), which Executions count (`where`), its checks, and who may override its verdict.                                                                |
| **Subject**     | The [execution tag](/articles/execution-tags) keys that identify what is judged, such as `release`, or `repo` and `pr`. Each set of values, such as `release=2.1`, is judged on its own. |
| **Check**       | One named rule. A Test Workflow check is decided by Executions; a manual check is decided by a person.                                                                                   |
| **Evaluation**  | The gate's verdict for one subject value, such as `release=2.1`, with the status of each check.                                                                                          |
| **Attestation** | A person's decision on an evaluation: approve or reject a manual check, or waive, hold or release the whole evaluation.                                                                  |

A typical flow:

1. Your pipeline runs Test Workflows and tags their Executions with the subject, for example `--tag release=2.1`.
2. When an Execution of a Test Workflow the gate checks finishes, Testkube finds the subject in its tags and recomputes that
   subject's evaluation. The first such Execution creates the evaluation.
3. The people who approve manual checks sign off on them, and, when needed, someone waives or holds the evaluation.
4. Your pipeline, release tooling or team reads the verdict: `passed`, `blocked`, `pending` or `held`.

## A First Quality Gate

Tag the Executions of the Test Workflows that the gate judges. The subject of this gate is `release`, so every Execution
needs a `release` tag:

```bash
testkube run testworkflow unit-tests --tag release=2.1 --tag branch=main
testkube run testworkflow api-smoke --tag release=2.1 --tag branch=main
```

You can also set tags in the Test Workflow itself, from a trigger or with the REST API (see
[Execution Tags](/articles/execution-tags)).

Then declare the gate:

```yaml title="release-gate.yaml"
apiVersion: qualitygates.testkube.io/v1alpha1
kind: QualityGate
metadata:
  name: release
spec:
  description: Everything a release needs before it ships.
  subject: [release]
  where:
    tags:
      branch: main
  checks:
    - name: unit
      workflowRef:
        name: unit-tests
    - name: api
      workflowRef:
        name: api-smoke
```

```bash
testkube apply -f release-gate.yaml
```

Each finished Execution tagged `release=2.1` and `branch=main` of `unit-tests` or `api-smoke` now updates the evaluation of
`release=2.1`. Its verdict is `passed` once the latest finished Execution of each of them passed.

You can also create the gate in the Dashboard: open **Quality Gates** in the Environment's navigation and select
**Create a Quality Gate**.

## Defining a Gate

The complete set of fields, with a gate that uses every kind of check:

```yaml title="release-gate.yaml"
apiVersion: qualitygates.testkube.io/v1alpha1
kind: QualityGate
metadata:
  name: release
spec:
  description: Everything a release needs before it ships.
  subject: [release]
  where:
    tags:
      branch: main
  checks:
    - name: coverage
      workflowRef:
        name: unit-tests
      pass: float(execution.outputs.coverage) >= 80
    - name: e2e
      workflowRef:
        selector:
          matchLabels:
            gate-group: e2e
    - name: perf
      required: false
      workflowRef:
        name: k6-load
    - name: release-signoff
      manual:
        prompt: Release owner sign-off
        inputs:
          changelogUrl:
            description: URL of the release changelog
            pattern: ^https://
          risk:
            enum: [low, medium, high]
            default: low
        approvers:
          - kind: user
            email: penn@example.com
  decisions:
    waive:
      - kind: user
        email: penn@example.com
    hold:
      - kind: user
        email: lee@example.com
```

### Name

`metadata.name` is the gate's name, unique in the Environment. Use up to 63 lowercase letters, numbers and dashes, starting
and ending with a letter or number.

### Subject

`subject` lists the execution tag keys that identify what is judged. Each distinct set of values gets its own evaluation:

- `subject: [release]` gives one evaluation per release: `release=2.0`, `release=2.1` and so on.
- `subject: [repo, pr]` gives one evaluation per pull request.
- An empty or missing `subject` gives one ongoing evaluation for every Execution the gate checks.

An Execution counts toward a subject only if it has every subject key as a tag. At most 10 keys of up to 63 characters each
are allowed, and keys can't contain commas or equals signs.

:::warning
The subject can't change once the gate exists, because its evaluations are keyed by it. To change it, delete the gate and
create it again.
:::

### Where

`where.tags` limits the whole gate to Executions with all of these tags, with exact values. In the example above, only
Executions tagged `branch=main` count. A key can't be both a subject key and a `where` tag. Values are up to 128 characters,
without commas or equals signs.

### Checks

A gate needs at least one check. Each check has a `name`, unique in the gate, and exactly one of `workflowRef` or `manual`.

`required` defaults to `true`. A check with `required: false` is advisory: it is shown with the evaluation but never changes
its verdict, even when it fails or can't be decided.

#### Test Workflow Checks

`workflowRef` names the Test Workflows that decide the check, with exactly one of:

- `name`: one Test Workflow.
- `selector.matchLabels`: every Test Workflow with all of these labels. A Test Workflow labelled later is included from then
  on. The selector needs at least one label.

For each Test Workflow, the check reads its latest **finished** Execution that has the subject's tags and the gate's `where`
tags. A running Execution isn't counted until it finishes. The check:

- **passes** when the latest Execution of every Test Workflow passed;
- **fails** when the latest Execution of any of them failed, was aborted or was canceled;
- is **pending** while any of them has no finished Execution in the subject yet.

A check whose selector matches no Test Workflow can't be decided and shows an error.

#### Pass Expressions

By default a Test Workflow check follows the status of its Executions. Set `pass` to decide it with an
[expression](/articles/test-workflows-expressions) instead, for example on a value the Test Workflow published:

```yaml
- name: coverage
  workflowRef:
    name: unit-tests
  pass: float(execution.outputs.coverage) >= 80
```

The expression is written without `{{ }}` and must give `true` (the check passes) or `false` (it fails). It runs once every
Test Workflow of the check has a finished Execution. Until then the check is pending, even if one of them failed, since the
expression may still pass it.

An expression can read:

| Variable     | Value                                                                                              |
| ------------ | -------------------------------------------------------------------------------------------------- |
| `execution`  | The latest Execution, when `workflowRef` sets `name`. Not available with a `selector`.             |
| `executions` | A list with the latest Execution of each Test Workflow of the check, for a `name` or a `selector`. |

Each Execution has the fields `id`, `name`, `workflow`, `status`, `outputs`, `errorMessage`, `errorReason`, `statusType`,
`statusReason`, `statusStep`, `stepErrors`, `stepReasons` and `stepAttempts`. `outputs` holds the values the Execution
published by writing to `/testkube/outputs/<key>` (see
[Sharing Data Between Executions](/articles/test-workflows-execution-sharing#publishing-output-values)). Output values are
strings, so convert them with `int()` or `float()` before comparing them with numbers.

Some examples:

```yaml
# Pass even if the Execution failed, as long as fewer than 5 tests failed.
pass: int(execution.outputs.failedTests) < 5

# Pass when every selected Test Workflow passed except a known flaky one.
pass: len(filter(executions, "_.value.status != 'passed' && _.value.workflow != 'flaky-e2e'")) == 0
```

Because the Control Plane runs the expression on every evaluation, it is limited to functions whose result can't grow larger
than their input: `len`, `int`, `float`, `bool`, `string`, `floor`, `ceil`, `round`, `hash`, `at`, `trim`, `any`, `date`,
`filter` and wildcards. `tojson`, `map`, `split`, `join`, `eval`, `range` and `jq` aren't allowed, and an expression is at most
1000 characters. A `filter` expression can read only its item.

An output that holds a [sensitive value](/articles/test-workflows-execution-sharing#sensitive-values) is withheld from the
Execution record. A pass expression that reads it, or that reads `outputs` without naming each output, makes the check fail
with an error that names the output.

#### Manual Checks

A manual check is decided by a person, for example a release owner's sign-off:

```yaml
- name: release-signoff
  manual:
    prompt: Release owner sign-off
    inputs:
      changelogUrl:
        description: URL of the release changelog
        pattern: ^https://
    approvers:
      - kind: user
        email: penn@example.com
```

- `prompt` is what the approver is asked to confirm, up to 500 characters.
- `approvers` lists who may approve or reject the check, by email. Without it, anyone with write access to the Environment can.
- `inputs` are values an approval must give, such as a changelog link or a ticket number. Names use letters, numbers, dashes
  and underscores; a check takes at most 20.

The check is pending until someone approves or rejects it. The latest approval or rejection decides it, so a check can be
rejected and later approved, or the other way round.

Inputs use the same fields as [Test Workflow config parameters](/articles/test-workflows-examples-configuration):

| Field                    | Applies to             | Meaning                                                             |
| ------------------------ | ---------------------- | ------------------------------------------------------------------- |
| `type`                   | All                    | `string` (default), `integer`, `number` or `boolean`.               |
| `description`            | All                    | Shown to the approver.                                              |
| `default`                | All                    | Makes the input optional: an approval without it stores this value. |
| `enum`                   | All but `boolean`      | The allowed values.                                                 |
| `pattern`                | `string`               | A regular expression the value must match.                          |
| `minLength`, `maxLength` | `string`               | The allowed length.                                                 |
| `minimum`, `maximum`     | `integer` and `number` | The allowed range.                                                  |

### Decisions

`decisions` lists who may override the verdict of the gate's evaluations, by email:

- `waive`: who may waive an evaluation, making its verdict `passed` while it is blocked or pending.
- `hold`: who may hold an evaluation, making its verdict `held`, and release a hold, including one someone else placed.

An empty or missing list means nobody may do it. A waiver or hold applies to the whole evaluation, and needs a reason.

## How the Verdict Is Decided

Each check has a status: `passed`, `failed`, `pending`, or `error` when it couldn't be decided (for example, a selector that
matches no Test Workflow, or a pass expression that doesn't give `true` or `false`).

The **computed result** is what the required checks decide, before any waiver or hold:

- `failed` when a required check failed or has an error;
- `pending` when a required check is pending;
- otherwise `passed`.

The **verdict** applies the decisions people made on top of it:

| Verdict   | When                                                                                      |
| --------- | ----------------------------------------------------------------------------------------- |
| `held`    | The latest hold or release of the evaluation is a hold. A hold overrides everything else. |
| `passed`  | The computed result is `passed`, or a waiver exists for the evaluation.                   |
| `blocked` | The computed result is `failed` and there is no waiver.                                   |
| `pending` | The computed result is `pending` and there is no waiver.                                  |

An evaluation also lists its **blocking checks**: the required checks that are failed, pending or have an error. A waived
evaluation shows `waived: true`, so you can tell it from one whose checks passed.

A waiver lasts for the life of the evaluation: a hold suspends it, and it takes effect again once the hold is released.

## Evaluations

Evaluations start on their own. When an Execution finishes, Testkube updates the evaluation of every gate in the Environment
that checks its Test Workflow, if the Execution has the gate's subject keys and `where` tags as tags. The first matching
Execution creates the evaluation.

To start one by hand, for example to see a release's verdict before any of its tests ran, open the gate in the Dashboard and
select **Run a new Evaluation**, then enter a value for each subject key. Each subject has at most one evaluation.

Each evaluation keeps:

- **its checks**, with the latest Execution of each Test Workflow, linked to its logs;
- **its history**, one entry for each change of outcome, newest first, with the status of each check at that time;
- **its attestations**, every approval, rejection, waiver, hold and release, with who made it, when, its reason and inputs.
  Attestations are never changed: a later one overrides an earlier one.

### Stale Evaluations and Recomputing

An evaluation's outcome is recomputed whenever a matching Execution finishes or someone makes an attestation. When you edit
the gate, existing evaluations keep their outcome and are marked **stale** until they are recomputed. Recompute one from the
Dashboard (**Run this Evaluation again**), the REST API or the MCP server to apply the gate as it is now to the latest finished
Executions.

Manual approvals name their check. If you rename a manual check, its earlier approvals no longer apply and the check is pending
again.

## Approving, Waiving and Holding

In the Dashboard, open the gate's **Evaluations** tab and select an evaluation:

- To decide a manual check, select **Approve** or **Reject** next to it, and fill in its inputs.
- To override the verdict, choose a decision such as **Waive Evaluation**, and give a reason.

Every decision is recorded as an attestation in the evaluation's **Activity**, with the user who made it.

Attestations are always made in a person's name. A request made with an [API token](/articles/api-token-management) is
refused: sign in as a user (in the Dashboard, the CLI after `testkube login`, or the hosted MCP endpoint with your user
account).

| Decision      | Who may make it                                                                          | Needs           |
| ------------- | ---------------------------------------------------------------------------------------- | --------------- |
| Approve       | The check's `approvers`, or anyone with write access to the Environment if it lists none | Its `inputs`    |
| Reject        | The check's `approvers`, or anyone with write access to the Environment if it lists none |                 |
| Waive         | The people in `decisions.waive`                                                          | A reason        |
| Hold, Release | The people in `decisions.hold`                                                           | A reason (hold) |

A person matches a list by any email address of their Testkube account, ignoring case. Emails aren't checked when the gate is
saved, so you can list someone who doesn't have a Testkube account yet.

## Managing Quality Gates

### Dashboard

**Quality Gates** in the Environment's navigation lists the gates with the verdict of each one's latest evaluation. A gate's
page has two tabs:

- **Evaluations**: each subject's verdict, its checks with their Executions, its history and its activity.
- **Settings**: the gate's name and description, subject, checks and its YAML definition, and deleting the gate.

### Testkube CLI

A `QualityGate` is a [Control Plane resource](/articles/control-plane-resources), so the CLI manages it like a Board or an AI
Agent:

```bash
testkube apply -f release-gate.yaml
testkube get qualitygate release -o yaml
testkube get qualitygates
testkube delete qualitygate release
```

Deleting a gate hides its evaluations and attestations. `testkube apply --dry-run` checks a manifest, including its `pass`
expressions, without contacting the Control Plane. The rules that apply to a `QualityGate` manifest are in
[Control Plane Resources as Code](/articles/control-plane-resources#quality-gates).

### REST API

The gates of an Environment are under `/organizations/{id}/environments/{envId}/quality-gates`, with each gate's evaluations,
their attestations and history below it:

| Path                                                 | Operations                                                     |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| `/quality-gates`                                     | List the gates, create a gate                                  |
| `/quality-gates/{gateId}`                            | Get, update or delete a gate                                   |
| `/quality-gates/{gateId}/evaluations`                | List the evaluations, start one for a subject                  |
| `/quality-gates/{gateId}/evaluations/{evaluationId}` | Get or delete an evaluation                                    |
| `.../evaluations/{evaluationId}/recompute`           | Recompute an evaluation                                        |
| `.../evaluations/{evaluationId}/snapshots`           | List an evaluation's history                                   |
| `.../evaluations/{evaluationId}/attestations`        | List the attestations, approve, reject, waive, hold or release |

A gate in a pipeline can, for example, read the evaluation of the release it's about to ship and stop unless its `verdict` is
`passed`.

### MCP Server

The [Testkube MCP server](/articles/mcp-overview) lets an AI Agent or coding assistant read verdicts and manage gates. See
[Quality Gates tools](/articles/mcp-tools#quality-gates).

### GitOps

A runner with the GitOps capability syncs `QualityGate` custom resources from its cluster, like the other Control Plane
resources (see [Syncing Control Plane Resources](/articles/gitops-overview#syncing-control-plane-resources)). With
[GitOps Ownership](/articles/control-plane-resources#gitops-ownership) on, a gate synced from Git can only be changed in Git;
other changes are refused with `409 managed-by-gitops`. Approvals, waivers and holds are not part of the gate, so people can
still make them on a gate that Git owns.

## Permissions

| Environment role | Can                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Read, Run        | See gates, evaluations, history and attestations                                                   |
| Write, Admin     | Also create, edit and delete gates, start, recompute and delete evaluations, and make attestations |

A gate's `approvers` and `decisions` lists narrow who may make each kind of attestation further, as described in
[Approving, Waiving and Holding](#approving-waiving-and-holding).

## Limits

| Limit                                            | Value                                             |
| ------------------------------------------------ | ------------------------------------------------- |
| Gate name                                        | 63 characters: lowercase letters, numbers, dashes |
| Subject keys                                     | 10, of up to 63 characters each                   |
| Tag values (subject and `where`)                 | 128 characters, without `,` or `=`                |
| Pass expression                                  | 1000 characters                                   |
| Manual check prompt                              | 500 characters                                    |
| Inputs per manual check                          | 20                                                |
| Input value                                      | 2000 characters                                   |
| People in an `approvers`, `waive` or `hold` list | 50                                                |
| Attestation reason                               | 2000 characters                                   |

## Enabling Quality Gates On-Prem

Quality Gates are on by default in Testkube Cloud. On a self-hosted Control Plane they are off by default while they are in
preview. They need PostgreSQL as the Control Plane database and are turned on with a Helm value of the `testkube-enterprise` chart:

```yaml
global:
  features:
    qualityGates: true
```

To sync gates from Git, the runner also needs the Control Plane resources turned on (see
[Syncing Control Plane Resources](/articles/gitops-overview#syncing-control-plane-resources)).
