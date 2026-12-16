---
title: A2A overview
description: How Testkube serves AI Agents and AI Test Creation over the Agent2Agent (A2A) protocol, the agent URL and Agent Card, the A2A 1.0 and 0.3 methods it answers, and what it does not support.
---

# Testkube A2A Server

Testkube serves your AI Agents and AI Test Creation over the [Agent2Agent (A2A) protocol](https://a2a-protocol.org), so agents outside Testkube can chat with them. Another team's agent, a CI job or an orchestration framework sends a message to an A2A URL, and Testkube runs the turn and returns the answer.

A2A is available from Testkube 2.16. It is off by default: see [Enabling A2A](/articles/a2a-enabling).

## How A2A maps onto Testkube

| A2A        | Testkube                                                                                     |
| ---------- | -------------------------------------------------------------------------------------------- |
| Agent      | An AI Agent with A2A turned on, or Test Creation                                             |
| Context    | A chat. The `contextId` is the chat's ID, and every message with that `contextId` goes to it |
| Task       | One turn of that chat: your message and the AI Agent's answer to it                          |
| Agent Card | A description of the AI Agent, its skill and the ways to sign in                             |

Every task is one turn. To carry on a conversation, send the next message with the same `contextId` and start a new task. The chat keeps its history, so the AI Agent remembers what was said, and the chat shows up in the dashboard with an **A2A** tag.

The live state of a turn stays in the AI service, so any replica of the Testkube API can answer any call, including a call that follows up on a task another replica started.

## The agent URL

Each target has its own A2A URL on your Testkube API address:

```text
<api-address>/organizations/<organization-id>/environments/<environment-id>/a2a/agents/<agent-id>
```

- For an AI Agent, `<agent-id>` is the AI Agent's ID. Copy the full URL from the AI Agent's **A2A** section in the dashboard.
- For Test Creation, `<agent-id>` is the reserved ID `test-creation`. Copy it from **AI & Integrations** → **Test Catalog**. See [Test Creation over A2A](/articles/a2a-test-creation).

On Testkube Cloud the API address is `https://api.testkube.io`. On a self-hosted install it is your own API address.

All JSON-RPC calls are `POST` requests to this URL.

## The Agent Card

The Agent Card is served at two addresses:

- `GET` on the agent URL itself.
- `GET <agent-url>/.well-known/agent-card.json`.

:::warning The card hangs off the agent URL
`/.well-known/agent-card.json` is relative to the **agent URL**, not to the root of the API address. A client that looks for the card at `<api-address>/.well-known/agent-card.json` finds nothing.
:::

Fetching the card needs the Read role in the Environment, so a client has to send credentials even to discover the agent:

```bash
curl -H "Authorization: Bearer <token>" -H "A2A-Version: 1.0" \
  "<agent-url>/.well-known/agent-card.json"
```

See [Authentication and access](/articles/a2a-authentication) for how a client without credentials finds the sign-in addresses.

An AI Agent's card describes:

- **Name and description**: the AI Agent's name and description. An AI Agent without a description reads "The _name_ AI Agent in Testkube."
- **Version**: when the AI Agent was last changed.
- **Provider**: Testkube.
- **One skill**, `chat`, with how to use the chat.
- **Capabilities**: `streaming` is `true` and `pushNotifications` is `false`.
- **Input modes** `text/plain` and `application/json`, and **output modes** `text/plain` and `text/markdown`.
- **Two interfaces** at the same URL: JSON-RPC for A2A 1.0 and JSON-RPC for A2A 0.3.
- **Security schemes**: `testkubeApiToken`, an HTTP Bearer API token, and `testkubeOAuth`, OAuth sign-in. `testkubeOAuth` appears when the installation runs the OAuth sign-in server. Sign-in also needs a dashboard address: see [Enabling A2A](/articles/a2a-enabling#what-a2a-needs-on-a-self-hosted-install).

Test Creation's card has the same capabilities, modes and interfaces, with the name "Testkube Test Creation," the version `1` and one skill, `write-tests`. Since Test Creation takes people only, its card offers OAuth sign-in, or, on an installation without OAuth sign-in, a Bearer token of a signed-in person.

Responses carry `Cache-Control: private, max-age=60`, `Vary: A2A-Version` and an `ETag`, so clients can cache the card and revalidate it.

## A2A 1.0 and 0.3 at one URL

Testkube answers both A2A 1.0 and A2A 0.3 at the same agent URL. The method name decides which version a call is: names with a `/` are 0.3.

| What                                | A2A 1.0                | A2A 0.3             |
| ----------------------------------- | ---------------------- | ------------------- |
| Send a message and wait             | `SendMessage`          | `message/send`      |
| Send a message and stream           | `SendStreamingMessage` | `message/stream`    |
| Read a task                         | `GetTask`              | `tasks/get`         |
| List your tasks                     | `ListTasks`            | Not in A2A 0.3      |
| Cancel a task                       | `CancelTask`           | `tasks/cancel`      |
| Follow a task that is still running | `SubscribeToTask`      | `tasks/resubscribe` |

Clients built on A2A 0.3, such as Strands Agents, use the 0.3 methods and need no change.

### The `A2A-Version` header

The `A2A-Version` header is read differently on a call and on the card:

- **On a JSON-RPC call**, a missing header is read as the version of the method you called. A header that names the other version is refused with error `-32009`, and the message says which header to send or which methods to call instead. An unknown version is refused the same way.
- **On the Agent Card**, `A2A-Version: 1.0` (or any `1.0.x`) returns the A2A 1.0 card. A missing header, or any other value, returns the default card. The card request is never refused for its version.

The default card is a single document that both A2A 1.0 and A2A 0.3 parsers can read. It lists the security schemes but no security requirements, so that clients on `a2a-go` releases before v2.6.0 can parse it, and either scheme on its own is enough. The A2A 1.0 card lists the requirements, again with either scheme on its own being enough.

## What is not supported

- **Push notifications.** The push notification methods, and a send that asks for one, are refused with error `-32003`. Poll the task, or stream it, instead.
- **File parts.** Messages carry text and data parts only. A file part is refused with error `-32005`.
- **The authenticated extended card.** Refused with error `-32004`.
- **Listing tasks in A2A 0.3.** A2A 0.3 has no method for it. Use `ListTasks` with A2A 1.0.

## Next steps

- [Enabling A2A](/articles/a2a-enabling): the switches and requirements, and where to copy each URL.
- [Authentication and access](/articles/a2a-authentication): API tokens, OAuth sign-in and roles.
- [Turns and tasks](/articles/a2a-turns): how to send messages, wait for the answer and read it.
- [Test Creation over A2A](/articles/a2a-test-creation): write tests from another agent.
- [Troubleshooting](/articles/a2a-troubleshooting): what each error means.
