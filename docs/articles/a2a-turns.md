---
title: A2A turns and tasks
description: How to send messages to a Testkube AI Agent over A2A, wait for and read the answer, handle turns that wait for a person, mark callers as unattended, cancel or follow tasks, and the limits that apply.
---

# Turns and tasks

Every A2A task is one turn of a chat: your message and the AI Agent's answer to it. This page covers AI Agents. Test Creation follows the same rules, with the differences listed in [Test Creation over A2A](/articles/a2a-test-creation).

## Send a message

A message needs:

- A `messageId` you choose. It makes the send safe to retry: sending the same `messageId` again returns the task it already created instead of starting another turn. That holds for a task that failed too, so after a refusal that says to send again, send with a new `messageId`.
- The role `user`.
- One or more text or data parts. Data parts reach the AI Agent as JSON. File parts are refused.

To **start a chat**, leave `contextId` out. The task you get back carries the new chat's `contextId`.

To **continue a chat**, send the next message with that `contextId` and **no** `taskId`. Each turn is a new task. A message that names a finished task is refused: "Task _T_ is _state_ and takes no more messages, because every task is one turn. To continue the chat, send a new message with `contextId` _C_ and no `taskId`."

A `contextId` must be one of your own A2A chats with this AI Agent. Chats started in the dashboard, or by another caller, can't be continued over A2A.

A first message in A2A 1.0:

```bash
curl -X POST "<agent-url>" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -H "A2A-Version: 1.0" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "SendMessage",
    "params": {
      "message": {
        "messageId": "3f6c2a1e-0d1b-4c55-9a7e-2b8f0c9d4e10",
        "role": "ROLE_USER",
        "parts": [{ "text": "In one sentence, what is a Test Workflow?" }]
      }
    }
  }'
```

The answer, shortened:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "task": {
      "id": "<task-id>",
      "contextId": "<context-id>",
      "status": { "state": "TASK_STATE_COMPLETED" },
      "artifacts": [
        {
          "artifactId": "answer",
          "name": "answer",
          "parts": [
            { "text": "A Test Workflow is ...", "mediaType": "text/markdown" }
          ]
        }
      ],
      "history": [
        {
          "role": "ROLE_USER",
          "parts": [{ "text": "In one sentence, what is a Test Workflow?" }]
        }
      ],
      "metadata": { "testkube.io/chatUrl": "<dashboard-chat-url>" }
    }
  }
}
```

In A2A 0.3 the same message is `message/send`, with no `A2A-Version` header, the role `user`, and a `kind` on the message and on every part:

```json
{
  "kind": "message",
  "messageId": "3f6c2a1e-0d1b-4c55-9a7e-2b8f0c9d4e10",
  "role": "user",
  "parts": [
    { "kind": "text", "text": "In one sentence, what is a Test Workflow?" }
  ]
}
```

A data part holds its JSON object in the field `data`. In A2A 0.3 it also carries `kind` set to `data`.

## Wait for the answer

There are three ways to wait:

| Way               | A2A 1.0                                                                    | A2A 0.3                                                               |
| ----------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Stream**        | `SendStreamingMessage`                                                     | `message/stream`                                                      |
| **Send and poll** | `SendMessage` with `configuration.returnImmediately: true`, then `GetTask` | `message/send` with `configuration.blocking: false`, then `tasks/get` |
| **Block**         | `SendMessage`                                                              | `message/send` (blocks when `blocking` is left out)                   |

A turn can take up to **3 hours**. A turn still running after 3 hours fails with "The turn did not end in time." This limit is fixed. The task fails, but the run isn't stopped in the AI service, so it may go on in the chat and keep it busy until it ends.

Testkube follows a turn to its end even if your client disconnects. Read the task again with `GetTask` or `tasks/get` to get the result. Reading a task also brings it up to date when it was left behind, so polling catches up on its own.

### Progress

While the turn runs, the task's `working` status message says what the AI Agent is doing: "Calling tool _X_." or "Tool _X_ failed. The AI Agent continues." Polling shows the latest one.

A stream shows more. Its status updates also carry the text the AI Agent writes before it calls a tool, and the tool name in the `testkube.io/tool` metadata of each tool update.

### Task states

| State            | When                                                            |
| ---------------- | --------------------------------------------------------------- |
| `submitted`      | The task is stored, before the AI service takes the message.    |
| `working`        | The turn is running.                                            |
| `completed`      | The turn ended, or it is waiting for a person (see below).      |
| `failed`         | The turn failed, timed out, or paused on an unattended request. |
| `canceled`       | The turn was canceled.                                          |
| `input-required` | Test Creation only: it asks the caller a question.              |

A2A 1.0 sends states as `TASK_STATE_*` values. Testkube never sets `rejected`.

## Read the answer

:::warning The answer is an artifact, not a message
The AI Agent's answer is in the task's **artifact** with ID and name `answer`. Its text part is Markdown (`text/markdown`). The task's `history` holds **only your own message**, so reading the last message of the history doesn't give you the answer.
:::

- The artifact holds the final answer only. Text the AI Agent wrote before its tool calls isn't part of it: a stream gets that text as `working` status updates, and a polling or blocking client doesn't get it.
- Only `completed` tasks have an `answer` artifact, and not every completed task has one: a turn that is waiting for a person has none.
- A2A 0.3 text parts carry no media type, so in A2A 0.3 the text part has none, but it is still Markdown.
- Test Creation adds a data part with structured results. AI Agents don't.
- Set `historyLength: 0` to leave your own message out of the task.

If Testkube stopped following a turn before it ended, the task is `completed` with no answer and the status message "The AI Agent's turn ended while Testkube wasn't following it, so its answer isn't here. Read it in the chat in the Testkube dashboard: _URL_." From Testkube 2.17, such a turn whose chat failed ends `failed`, with a message that points to the chat.

## When the AI Agent waits for a person

An AI Agent can stop partway through a turn because a person has to approve a tool call or answer a question in the dashboard.

:::warning A pause ends the task `completed`, not `input-required`
For an AI Agent, a pause ends the task in state **`completed`**, with no `answer` artifact. The A2A caller can't approve the tool or answer the question: only a Testkube user can, in the dashboard. Check the metadata below before you treat a completed task as done.
:::

The task then carries:

- A status message that says what is waiting and links to the chat, for example "Waiting for a Testkube user to give approval of _tools_ in the Testkube dashboard: _URL_."
- `testkube.io/waitingFor` metadata:

  | Field          | What                                                                                    |
  | -------------- | --------------------------------------------------------------------------------------- |
  | `kind`         | `approval`, `question` or `answer`. Test Creation adds `testBundle` and `agentQuestion` |
  | `waitingSince` | When the pause started (RFC 3339, UTC)                                                  |
  | `chatUrl`      | The chat in the dashboard. Empty when no dashboard address is configured                |
  | `tools`        | The tools waiting for approval, for `approval`                                          |
  | `questions`    | The questions, for `question`                                                           |

- `testkube.io/chatUrl` metadata on the task, when a dashboard address is configured.

Until a person answers in the dashboard, a new message in that chat is refused with error `-32004`: "Context _C_ is waiting for a Testkube user to approve _tools_ in the Testkube dashboard: _URL_. After they answer, send again." When they have answered, send your next message in the same chat.

To avoid pauses, turn on **Automatically approved** for the [tools the AI Agent may call](/articles/defining-ai-agents#configuring-mcp-server-tools), or send the request unattended so that a pause fails fast.

### Unattended callers

A caller with nobody behind it, such as a scheduled job, can't wait for a person. Mark the request **unattended** in either way:

- The message metadata `testkube.io/unattended: true`.
- The HTTP header `X-Testkube-Unattended: true`, for clients that can set headers but not message metadata, such as Strands Agents.

:::tip Mark automation unattended
An unattended request never leaves a pause waiting in the dashboard. When the AI Agent would pause, Testkube declines the run and fails the task with the reason and the fix.
:::

| The AI Agent needs              | The task fails with                                                                                                                                                                 |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A tool approved                 | "The AI Agent needs a Testkube user to approve _tools_, and this request was unattended. Mark the tool auto-approved for this AI Agent, or send the request attended."              |
| An answer to its question       | "The AI Agent needs a Testkube user to answer its question, and this request was unattended. Put the answer in the message, or send the request attended. The question: _question_" |
| Another answer in the dashboard | "The AI Agent needs a Testkube user to answer in the dashboard, and this request was unattended. Send the request attended."                                                        |

If Testkube can't confirm the decline, the message adds "Testkube couldn't decline it, so a Testkube user may still see it waiting in the Testkube dashboard: _URL_." The task then keeps its `testkube.io/waitingFor` metadata.

Unattended requests are also subject to the [rule for turns with no person behind them](/articles/a2a-authentication#turns-with-no-person-behind-them).

## One turn at a time

A chat runs one turn at a time. A message sent while a turn is running in the same chat is refused with error `-32004`: "Context _C_ is busy with task _T_. Wait for it to end, then send again." If the turn was started somewhere else, such as in the dashboard, the message is "The chat is busy with another turn. Wait for it to end, then send again."

## Cancel a task

`CancelTask` (`tasks/cancel` in A2A 0.3) stops the run of that task only. It can never stop a later turn of the same chat. The canceled task reads "The turn was canceled."

A cancel is refused with error `-32002` when:

- The task has already ended.
- Its turn has already ended. Read it with `GetTask` or `tasks/get`.
- Its run hasn't started in the AI service yet. Try again in a moment.

## Follow a running task

`SubscribeToTask` (`tasks/resubscribe` in A2A 0.3) streams the updates of a task that is still running, for example after your stream dropped. A task that has already ended is refused with error `-32004`: read it with `GetTask` or `tasks/get` instead.

## List your tasks

`ListTasks` (A2A 1.0 only) lists your own tasks with this AI Agent, newest first.

- `pageSize` defaults to 50, and the most is 100. Use `nextPageToken` as the next `pageToken`. The response carries `totalSize`.
- Filter by `contextId`, `status` and `statusTimestampAfter`.
- Artifacts are left out unless you set `includeArtifacts: true`. `historyLength` works as for `GetTask`.

## Push notifications

Testkube doesn't send push notifications. The push notification methods, and a send that asks for one, are refused with error `-32003`: "This agent doesn't send push notifications. Poll GetTask instead." (`tasks/get` for A2A 0.3 callers)

## Limits

| Limit                           | Value                                     | When it is exceeded                                                                                          |
| ------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Message text                    | 64 KiB, data parts counted as JSON        | Error `-32602`: "…more than the 64 KiB an AI Agent takes. Send a shorter message, or split it across turns." |
| Whole message                   | 256 KiB, metadata and extensions included | Error `-32602`: "…more than the 256 KiB an AI Agent takes. Send less metadata."                              |
| Request body                    | 1 MiB                                     | JSON-RPC parse error `-32700`                                                                                |
| Turns and subscriptions at once | 20 per caller, **per API replica**        | Error `-32000`: "You already have 20 turns and subscriptions running with AI Agents…"                        |
| Turn length                     | 3 hours                                   | The task fails: "The turn did not end in time."                                                              |

The 20 count covers every running turn of the caller, whether blocking, streaming or detached, and every subscription, across all AI Agents and Test Creation. Each replica of the Testkube API counts on its own, so the total a caller can run depends on how many replicas you run. Close streams you no longer read.

None of these limits can be configured.

## Errors from the AI service

When the AI service refuses to start or continue a turn, the caller gets a JSON-RPC error:

| Code     | Cause                                                                         |
| -------- | ----------------------------------------------------------------------------- |
| `-32000` | The plan's AI sessions are used up, a token limit is reached, or AI is paused |
| `-31403` | An access problem                                                             |
| `-32602` | A chat that was deleted, or a request the AI service found not valid          |
| `-32600` | Any other refusal from the AI service                                         |
| `-32603` | An unexpected failure                                                         |

To try again, send with a new `messageId`: a refused send may already have stored a `failed` task under the old one.

From Testkube 2.17, a token limit or a pause of AI says whose limit or pause it is (the organization, the Environment, the AI Agent or the member) and when it ends, both in this error and when it stops a turn that was already running. In 2.17 a moderation or topic guardrail that refuses the message ends the task `failed` with the guardrail's own text as its status message.

See [Troubleshooting](/articles/a2a-troubleshooting) for the HTTP errors a request can get before it reaches the AI Agent.
