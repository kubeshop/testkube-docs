---
title: Test Creation over A2A
description: Ask AI Test Creation to write and run tests from another agent over A2A, using the reserved `test-creation` agent ID - who can call it, how to name a Test Bundle or repository, the questions it asks, the results it returns, and the pull request link.
---

# Test Creation over A2A

Another agent can ask [AI Test Creation](/articles/ai-test-creation-getting-started) to write tests. It names a Test Bundle or a repository, and Testkube writes the tests in that Test Bundle's Sandbox, runs them, and returns the Execution with links to it and to the chat.

Test Creation is served at the reserved agent ID `test-creation`, one per Environment:

```text
<api-address>/organizations/<organization-id>/environments/<environment-id>/a2a/agents/test-creation
```

Copy it from **AI & Integrations** → **Test Catalog**, in the **Test Creation over A2A** card. The same URL serves every Test Bundle in the Environment.

Test Creation follows the A2A rules in [Turns and tasks](/articles/a2a-turns), with the differences on this page.

## Requirements

Test Creation has no A2A switch of its own. It answers once:

- The deployment serves A2A and the organization has **A2A** on in **Product Features**. See [Enabling A2A](/articles/a2a-enabling).
- Test Bundles and their Sandboxes are configured on the installation. See [AI Test Creation](/articles/ai-test-creation).
- Your plan includes Test Authoring.

When any of these is missing, the Test Creation URL answers `404`, like every other A2A gate. A plan without Test Authoring answers `404` too, not `402`.

## Who can call Test Creation

Test Creation writes tests as a person, so it refuses API tokens. Sign in through OAuth with scope `a2a:full`. See [Authentication and access](/articles/a2a-authentication#oauth-sign-in).

| To                                      | You need                                                                 |
| --------------------------------------- | ------------------------------------------------------------------------ |
| Fetch the Agent Card                    | The **Read** role. Any token works, an API token included.               |
| Send messages                           | OAuth sign-in as a Member with the **Run** role and Test Creation access |
| Create a Test Bundle, or wake a Sandbox | The **Write** role as well                                               |

:::warning API tokens are refused
A call with an API token answers `403`: "Test Creation writes tests as a person with Test Creation access, and an API token is not a person (test creation access required). Sign in with OAuth, scope `a2a:full`, as a Member with Test Creation access." The same token can still fetch the Agent Card, so a working card doesn't mean calls will work.
:::

**Test Creation access** means a [Test Creation seat](/articles/ai-usage#test-creation-seats), or, on plans with daily Test Creation sessions, a member who isn't read-only. Without it, calls answer `403`: "You don't have Test Creation access in this organization (test creation access required). Ask an organization admin for it." Installations without AI pricing skip this check.

Test Creation chats started over A2A are private to the person who signed in.

## Name a Test Bundle or a repository

Name what to work on in the first message of a chat, in a data part or in the text.

**In a data part**, which is the most reliable:

```json
{ "testBundleId": "tb_0123456789abcdef0123456789abcdef" }
```

```json
{ "repository": "acme/shop", "branch": "main" }
```

In an A2A 1.0 message, the data part sits next to the text:

```json
{
  "messageId": "9b1d7c40-5e2a-4f0b-8c3d-1a6e2f7b9c05",
  "role": "ROLE_USER",
  "parts": [
    { "text": "Write a smoke test for the login page." },
    { "data": { "testBundleId": "tb_0123456789abcdef0123456789abcdef" } }
  ]
}
```

- `testBundleId`: a Test Bundle ID.
- `repository`: a repository URL, an SSH remote such as `git@host:group/project.git`, or `owner/name` for GitHub. A URL with `/tree/<branch>` (GitHub) or `/-/tree/<branch>` (GitLab) names the branch too. Any host other than GitHub is read as GitLab.
- `branch`: the branch to start from. It wins over a branch in the URL.

Each value must be a non-empty string, and a message can't name two different values for the same key.

**In the text**, Test Creation finds:

- A Test Bundle ID: `tb_` followed by 32 hexadecimal characters.
- A `github.com` URL, or a GitLab URL that is an SSH remote, ends in `.git`, contains `/-/`, or has `gitlab` in its host.
- Any other repository URL or `owner/name`, when it is next to the word "repo" or "repository," in backticks, or the whole text.

Test Bundle names aren't matched in a new message: use the ID. Text that names two IDs or two repositories names neither, and Test Creation asks which one to use. A self-hosted GitLab URL is found most reliably in a `repository` data part.

Test Creation looks in this order: `testBundleId` in a data part, `repository` in a data part, an ID in the text, a repository in the text.

A chat stays on the Test Bundle it started on. A follow-up that names `testBundleId` is refused: start a new chat, with no `contextId`, to work in another Test Bundle.

### When a repository is named

Testkube first checks that the organization can read the repository:

- **GitHub:** the Testkube GitHub App is installed on the owner and has access to the repository. See [GitHub](/articles/ai-test-creation-github).
- **GitLab:** the organization has a GitLab connection to that host that can read the project. See [GitLab](/articles/ai-test-creation-gitlab).

If it can't, the message is refused with "Testkube can't read _repository_." and says where to set the access up. Naming a Test Bundle by its ID skips this check.

Then:

- **One Test Bundle** is connected to the repository: Test Creation uses it.
- **Several** are connected: Test Creation asks which one (see below).
- **None** is connected: Test Creation creates one.

When the message names nothing Test Creation can use, such as an unknown ID or no target at all, it lists up to 100 of the Environment's Test Bundles and asks which one to use. An Environment with no Test Bundles at all refuses the message: "This Environment has no Test Bundles yet. Create one in the Test Catalog, then send again."

### Creating a Test Bundle

When no Test Bundle is connected to the repository, Test Creation creates one, starts its Sandbox and connects the repository. This needs the **Write** role, checked before anything is created, and is subject to the AI governance limits on starting Sandboxes. Without it, the message is refused and says to call with Write, or to create the Test Bundle from the repository in the Test Catalog first.

The task returns at once in state `working`, with the status "No Test Bundle in this Environment is connected to _repository_, so Test Creation is creating one." It then reports each step as a status update:

1. "Creating a Test Bundle for _repository_."
2. "Created Test Bundle _name_ (_id_). Starting its Sandbox, which can take a few minutes."
3. "The Sandbox of Test Bundle _name_ (_id_) is running. Connecting _repository_."
4. "Connected _repository_ to Test Bundle _name_ (_id_). Starting the chat."

The new Test Bundle is named after the repository. Its Sandbox must be running within 5 minutes. If a step fails before the repository is connected, the new Test Bundle is deleted again, and the failure says so; if that delete fails too, it names the Test Bundle left behind. Once the repository is connected, the Test Bundle stays. The task can't be canceled while the Test Bundle is being set up: cancel once the chat starts.

### Sleeping and stopped Sandboxes

- A **sleeping** Sandbox is woken for a caller with the **Write** role, within the AI governance limits on starting Sandboxes. Without it: "The Test Bundle's Sandbox is asleep, and waking it needs the Write role in this Environment. Call with Write, or open the Test Bundle in the dashboard to wake it, then send again."
- A **stopped** Sandbox can't be resumed over A2A: "The Test Bundle's Sandbox is stopped. Open the Test Bundle in the dashboard to resume it, then send again."

## How Test Creation works over A2A

Test Creation treats your message as the agreed plan. It doesn't ask you to approve a plan, it picks the Test Workflow name itself, and by default it writes the tests, runs them once and reports. To get something else, say so in the message, for example "write the files and pause" or "fix errors and rerun." The report lists the files, the Test Workflow, the Execution result and the assumptions it made.

## Questions and pauses

Unlike an AI Agent, Test Creation can ask **you** some questions. Those end the task in state `input-required`, and you answer **in the same task**, by sending a message with its `taskId`.

| What Test Creation needs                   | Task state       | `testkube.io/waitingFor` `kind` | Who answers                       |
| ------------------------------------------ | ---------------- | ------------------------------- | --------------------------------- |
| Which Test Bundle to use                   | `input-required` | `testBundle`                    | You, in the same task             |
| An answer to a question you can decide     | `input-required` | `agentQuestion`                 | You, in the same task             |
| A tool approved, or a credential           | `completed`      | `approval`                      | A Testkube user, in the dashboard |
| A question that can't be answered over A2A | `completed`      | `question`                      | A Testkube user, in the dashboard |
| Another answer in the dashboard            | `completed`      | `answer`                        | A Testkube user, in the dashboard |

**Choosing a Test Bundle.** The status message lists the choices and ends "Answer in this task with the id of the Test Bundle to work in, or send a new message that names it by its id." The Test Bundle's exact name, as the whole answer, works too. The `waitingFor` metadata carries `question` and `choices`, each with `id` and `name`, and `more` when there are more choices than listed. Answer with an ID in the text or in a data part, or with a Test Bundle's exact name. An answer that doesn't name exactly one choice is asked again.

**Answering a question.** The status message starts "Testkube Test Creation asks:" and ends "Answer in this task (its `taskId`) with an option's label or in your own words." The `waitingFor` metadata carries `question`, `questions` (each with `header`, `question`, `options` with `label`, `description` and `recommended`, and `multiSelect`) and `chatUrl`. Answer with an option's label, matched without regard to case, or in your own words, up to 10,000 characters. When the chat asks several questions at once, your one answer goes to each of them.

**Approvals and credentials** work as for AI Agents: the task ends `completed` with a link to the chat, and a Testkube user answers in the dashboard. A credential request is reported as `kind: approval`, with the credential's name in `tools`. See [When the AI Agent waits for a person](/articles/a2a-turns#when-the-ai-agent-waits-for-a-person).

An [unattended request](/articles/a2a-turns#unattended-callers) is never asked anything by the chat: the task fails at the chat's first pause of any kind. The question of which Test Bundle to use is still asked, so name the Test Bundle in unattended requests.

## The result

The `answer` artifact of a completed turn holds two parts: the Markdown answer, and a data part with the facts of the turn.

| Field             | What                                                     |
| ----------------- | -------------------------------------------------------- |
| `testBundleId`    | The Test Bundle. Always present.                         |
| `testBundleName`  | Its name.                                                |
| `branch`          | The chat's branch, once the chat has committed something |
| `workflowName`    | The Test Workflow                                        |
| `executionId`     | The last Execution the turn started                      |
| `executionStatus` | Its status                                               |
| `executionUrl`    | The Execution in the dashboard                           |
| `chatUrl`         | The chat in the dashboard                                |

Fields with no value are left out. The same facts are appended to the Markdown answer as a list, so clients that read only text get them too.

## The pull request link

Test Creation can push the chat's branch at the end of a turn and return a link to open a pull request on GitHub, or a merge request on GitLab, so the caller doesn't need the dashboard to publish the tests.

:::info Off by default
The pull request link is off by default. On a self-hosted install, turn it on by setting the environment variable `FEATURE_A2A_PUBLISH=true` on the Testkube API. The Helm chart has no value of its own for it, so set it through `additionalEnv`:

```yaml
testkube-cloud-api:
  additionalEnv:
    FEATURE_A2A_PUBLISH: "true"
```

While it is off, the result names the chat's branch only, and a person publishes it from the chat in the dashboard.
:::

When it is on, once the chat has committed, every completed turn publishes the chat as the caller, as **Publish** does in the dashboard. That takes the **Write** role in the Environment, and the caller must have started or taken part in the chat. The result's data part gains:

| Field            | What                                                                   |
| ---------------- | ---------------------------------------------------------------------- |
| `compareUrl`     | Opens a pull request (a merge request on GitLab) for the chat's branch |
| `pullRequestUrl` | The pull request already open for the branch, if there is one          |
| `publishReason`  | Why the branch wasn't pushed                                           |

The Markdown answer gains one line: the pull request, a link to open one, or why the branch wasn't pushed.

| `publishReason`                   | Meaning                                                                                                                                                                                                                                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `a2a-publish-write-role-required` | The caller doesn't have the Write role. Publish the chat from the dashboard.                                                                                                                                                                             |
| `a2a-publish-still-running`       | The push took longer than 60 seconds and goes on by itself. The next turn's result links the branch.                                                                                                                                                     |
| `a2a-publish-branch-deleted`      | The branch was deleted after it was pushed, usually because its pull request merged. It isn't pushed again over A2A; Publish in the dashboard can.                                                                                                       |
| `a2a-publish-not-found`           | The caller can't publish this chat.                                                                                                                                                                                                                      |
| `session-publish-...`             | The same reasons **Publish** gives in the dashboard, such as `session-publish-not-participant`, `session-publish-workspace-busy` or `session-publish-github-write-not-granted`. `session-publish-unknown` means something went wrong on Testkube's side. |

The turn waits up to 60 seconds for the push. When the Sandbox is busy, or another publish of the chat is running, Testkube keeps retrying in the background for up to 4 minutes, and the next turn's result reports how it went. Every push over A2A is recorded in the [Audit log](/articles/audit-logs) as **Assistant Session Published** with the **A2A** source.

## Related

- [Getting started with AI Test Creation](/articles/ai-test-creation-getting-started)
- [Test Bundles](/articles/ai-test-creation-test-bundles)
- [Authentication and access](/articles/a2a-authentication)
- [Troubleshooting](/articles/a2a-troubleshooting)
