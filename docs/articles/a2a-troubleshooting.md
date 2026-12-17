---
title: Troubleshooting A2A
description: Find out why an A2A request to Testkube fails - the checklist behind the uniform `404`, the `401`, `402` and `403` answers, common symptoms and their fixes, the API log entry that names the cause, and the audit records.
---

# Troubleshooting A2A

## The `404` doesn't say why

Most A2A problems answer the same `404`, on purpose:

```json
{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "This AI Agent is not available over A2A. Check the agent URL and that A2A is turned on for the organization and for the AI Agent.",
  "instance": "<the path you requested>"
}
```

The same answer covers more than ten causes, from "A2A is off for the deployment" to "you may not use this AI Agent," so that it never reveals whether an AI Agent exists. It doesn't mean the agent was not found: walk the checklist below, in the order Testkube checks it.

| #   | Check                                                                                                                     | Where to fix it                                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1   | The deployment serves A2A (`A2A_ENABLED`).                                                                                | [Enabling A2A](/articles/a2a-enabling#1-turn-on-a2a-for-the-deployment)                               |
| 2   | The Environment ID in the URL is right and belongs to the organization.                                                   | Copy the URL from the dashboard again.                                                                |
| 3   | The organization has **A2A** on in **Product Features**.                                                                  | [Enabling A2A](/articles/a2a-enabling#2-turn-on-a2a-for-the-organization)                             |
| 4   | The installation runs on PostgreSQL.                                                                                      | [What A2A needs](/articles/a2a-enabling#what-a2a-needs-on-a-self-hosted-install)                      |
| 5   | The AI service is configured.                                                                                             | [What A2A needs](/articles/a2a-enabling#what-a2a-needs-on-a-self-hosted-install)                      |
| 6   | **Test Creation:** Test Bundles and Sandboxes are configured, and the plan includes Test Authoring.                       | [Test Creation over A2A](/articles/a2a-test-creation#requirements)                                    |
| 7   | **AI Agent:** AI Agents are configured on the installation.                                                               | [Enabling AI](/articles/ai-enabling)                                                                  |
| 8   | **AI Agent:** the agent ID is right.                                                                                      | Copy the URL from the AI Agent's **A2A** section again.                                               |
| 9   | **AI Agent:** the caller may use it under its access setting.                                                             | [Which AI Agents a caller can reach](/articles/a2a-authentication#which-ai-agents-a-caller-can-reach) |
| 10  | **AI Agent:** A2A is on for the AI Agent.                                                                                 | [Enabling A2A](/articles/a2a-enabling#3-turn-on-a2a-for-an-ai-agent)                                  |
| 11  | **Agent Card only:** the AI Agent isn't hidden in this Environment. Calls to a hidden AI Agent get a clear error instead. | [AI Agent access](/articles/ai-agent-access#show-or-hide-an-ai-agent-in-an-environment)               |
| 12  | **Agent Card only:** `API_BASE_URL` is set.                                                                               | [Enabling A2A](/articles/a2a-enabling#what-a2a-needs-on-a-self-hosted-install)                        |

Check 6 applies to Test Creation only, and checks 7 to 11 to AI Agents only. If calls work but the card answers `404`, start at check 11. A wrong organization ID answers `403`, not `404`, because the token has no access to that organization.

## Answers that do explain

| Status | Cause                                                                                                        | What to do                                                                                                    |
| ------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `401`  | No token, or a token that isn't valid.                                                                       | Send a Bearer token. The `WWW-Authenticate` header points OAuth clients at the sign-in addresses.             |
| `402`  | The organization is blocked: "This organization is blocked. Reactivate it to use AI Agents."                 | Reactivate the organization.                                                                                  |
| `403`  | The token lacks the role: **Read** for the card, **Run** for calls.                                          | Give the token or person the role. See [Roles](/articles/a2a-authentication#roles).                           |
| `403`  | The token is for another organization the caller doesn't belong to.                                          | Use a token of this organization.                                                                             |
| `403`  | An OAuth token signed in for the MCP Server: "This token was issued for another kind of client, MCP or A2A…" | Sign in again from the A2A client.                                                                            |
| `403`  | Test Creation with an API token: "…an API token is not a person…"                                            | Sign in with OAuth. See [Who can call Test Creation](/articles/a2a-test-creation#who-can-call-test-creation). |
| `403`  | Test Creation without Test Creation access: "You don't have Test Creation access in this organization…"      | Ask an organization admin for a Test Creation seat.                                                           |

:::tip `403` on Test Creation with an API token
This is the most common Test Creation error. The same API token fetches the Agent Card without trouble, because the card needs only the Read role. Calls need a person signed in through OAuth.
:::

## Common symptoms

| Symptom                                                                            | Cause and fix                                                                                                                                                                                     |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The client can't find the Agent Card.                                              | The card is at `<agent-url>/.well-known/agent-card.json`, not at the root of the API address. See [The Agent Card](/articles/a2a-overview#the-agent-card).                                        |
| Calls work but the card answers `404`.                                             | The AI Agent is hidden in this Environment, or `API_BASE_URL` isn't set on the Testkube API.                                                                                                      |
| OAuth sign-in fails with "sign-in is not configured on this server."               | `DASHBOARD_ADDRESS` isn't set on the Testkube API.                                                                                                                                                |
| The task is `completed` but has no answer.                                         | The AI Agent is waiting for a person. Read `testkube.io/waitingFor` and open its `chatUrl`. See [When the AI Agent waits for a person](/articles/a2a-turns#when-the-ai-agent-waits-for-a-person). |
| The client reads an empty or repeated answer.                                      | It reads the history. The answer is the `answer` artifact. See [Read the answer](/articles/a2a-turns#read-the-answer).                                                                            |
| A follow-up is refused: "…is waiting for a Testkube user to…."                     | A person must answer in the dashboard first. Mark automation [unattended](/articles/a2a-turns#unattended-callers).                                                                                |
| A follow-up is refused: "…is busy with task…."                                     | A turn is still running in that chat. Wait for it to end.                                                                                                                                         |
| A follow-up is refused: "…takes no more messages, because every task is one turn." | Send the next message with the `contextId` and no `taskId`.                                                                                                                                       |
| Error `-31403` naming an MCP server.                                               | The AI Agent signs in to that MCP Server as a person. See [Turns with no person behind them](/articles/a2a-authentication#turns-with-no-person-behind-them).                                      |
| Error `-32009` about `A2A-Version`.                                                | The header names the other protocol version than the method. See [The A2A-Version header](/articles/a2a-overview#the-a2a-version-header).                                                         |
| Error `-32601` for `tasks/list`.                                                   | A2A 0.3 has no task listing. Use `ListTasks` with A2A 1.0.                                                                                                                                        |
| Error `-32000`: "You already have 20 turns and subscriptions running…."            | The caller reached its limit on this API replica. Close streams it no longer reads. See [Limits](/articles/a2a-turns#limits).                                                                     |
| A hidden AI Agent refuses new chats.                                               | Show it again in the Environment, or continue an existing chat with its `contextId`.                                                                                                              |

## Find the cause in the API logs

On a self-hosted install, the Testkube API logs every A2A `404` at info level with the message `A2A call refused`. The entry carries `handler: a2a`, the organization, Environment and AI Agent IDs, and a `reason` that names the check that failed. Search the API logs for it before you walk the checklist:

| `reason`                                                                                 | Check |
| ---------------------------------------------------------------------------------------- | ----- |
| `A2A is turned off for this deployment`                                                  | 1     |
| `environment not found`, `organization not found or does not own the environment`        | 2     |
| `a2aEnabled is off for the organization`                                                 | 3     |
| `A2A tasks are not configured: A2A needs the PostgreSQL backend`                         | 4     |
| `the AI service is not configured`                                                       | 5     |
| `Test Bundles or Sandboxes are not configured`, `the plan does not offer Test Authoring` | 6     |
| `AI Agents are not configured`                                                           | 7     |
| `AI Agent not found`                                                                     | 8     |
| `caller may not use the AI Agent`                                                        | 9     |
| `A2A is off for the AI Agent`                                                            | 10    |
| `the AI Agent is hidden`                                                                 | 11    |
| `API_BASE_URL is not set, so the Agent Card has no public URL to name`                   | 12    |

A blocked organization is logged with the reason `organization plan is blocked`, and a missing role as `A2A call refused by role`. A missing or invalid token gets its `401` from the API's sign-in check before the A2A handler runs, so it has no `A2A call refused` entry.

## Contacting Testkube support

On Testkube Cloud, or when the logs don't settle it, send Testkube support the organization ID, the Environment ID, the A2A URL, the time of the call with its time zone, the HTTP status, and the JSON-RPC error code and message if there was one. Never send the token.

## Audit trail

The [Audit log](/articles/audit-logs) records A2A like this:

- **A2A Message Sent** (`a2a.message.sent`) and **A2A Task Canceled** (`a2a.task.canceled`), with the **A2A** source. The actor is the caller, the object is the AI Agent or Test Creation (`test-creation`), and the metadata holds `a2aMethod`, `taskId` and `contextId`.
- Reads aren't audited: fetching the card, reading and listing tasks.
- Tools an AI Agent calls during an A2A turn are recorded with the **AI Agent** source, as the AI Agent acting for the caller, with `origin: a2a` in the metadata. The Audit log shows them as made "from another agent."

In the dashboard, chats started over A2A carry an **A2A** tag in the Chats list: "Started by an A2A client."
