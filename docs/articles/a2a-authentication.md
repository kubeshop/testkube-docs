---
title: A2A authentication and access
description: How A2A clients authenticate to Testkube with an API token or OAuth sign-in (scope `a2a:full`), the roles the Agent Card and calls need, which AI Agents a caller can reach, and the rule that refuses turns with no person behind them.
---

# Authentication and access

Every A2A request, the Agent Card included, needs a Bearer token. There are two kinds:

| Way in            | Who the calls run as     | AI Agents | Test Creation          |
| ----------------- | ------------------------ | --------- | ---------------------- |
| **API token**     | The token                | Yes       | Only to fetch the card |
| **OAuth sign-in** | The person who signed in | Yes       | Yes                    |

## API tokens

Create an API token with the **Run** role in the Environment, and send it as `Authorization: Bearer <token>`. See [API token management](/articles/api-token-management).

API tokens suit automation: CI jobs and agents that run with nobody present. Chats started with an API token aren't private: everyone in the Environment who can see chats and may use the AI Agent sees them.

## OAuth sign-in

A2A clients can sign a person in through OAuth, as MCP clients can. The person approves the client on a consent page in the dashboard and picks the Organization, and every call then runs as that person, in that Organization only.

- **Grant:** authorization code with PKCE. Only the `S256` method is accepted.
- **Scope:** `a2a:full`.
- **Client registration:** open and dynamic. Clients register themselves at the registration endpoint and get a client ID that starts with `tkcdcr_`, or use a client ID metadata document URL as their client ID. There is no fixed client ID to copy from the dashboard.

The OAuth addresses are on your API address:

| Endpoint                      | Path                                      |
| ----------------------------- | ----------------------------------------- |
| Authorization server metadata | `/.well-known/oauth-authorization-server` |
| Authorization                 | `/oauth/authorize`                        |
| Token                         | `/oauth/token`                            |
| Client registration           | `/oauth/register`                         |
| Revocation                    | `/oauth/revoke`                           |

An OAuth token signed in for the Testkube MCP Server only, with scope `mcp:full`, doesn't work for A2A, and a token signed in for A2A only doesn't work for MCP. Using one in the wrong place answers `403` with "This token was issued for another kind of client, MCP or A2A, and does not work here. Sign in again from this client."

Chats that a person starts over OAuth are private to that person. Nobody else sees them, admins included.

### How OAuth clients find the sign-in addresses

The Agent Card needs a token too, so a client with no credentials can't read it. It starts from the A2A URL instead:

1. A request to the A2A URL, or to its card, without a token answers `401` with:

   ```text
   WWW-Authenticate: Bearer resource_metadata="<api-address>/.well-known/oauth-protected-resource/organizations/<organization-id>/environments/<environment-id>/a2a/agents/<agent-id>", scope="a2a:full"
   ```

2. That protected resource document ([RFC 9728](https://www.rfc-editor.org/rfc/rfc9728)) names the authorization server and lists the scope `a2a:full`.
3. The authorization server's metadata document ([RFC 8414](https://www.rfc-editor.org/rfc/rfc8414)) lists the authorization, token, registration and revocation endpoints.

Once a client has a token, the Agent Card's `testkubeOAuth` scheme also carries the authorization URL, the token URL and the metadata URL.

OAuth sign-in needs `DASHBOARD_ADDRESS` on a self-hosted install. Without it, the card still offers OAuth but sign-in fails with "sign-in is not configured on this server," and the dashboard offers API tokens only. See [Enabling A2A](/articles/a2a-enabling#what-a2a-needs-on-a-self-hosted-install).

## Roles

| Request              | Role needed in the Environment |
| -------------------- | ------------------------------ |
| Fetch the Agent Card | **Read**                       |
| Every JSON-RPC call  | **Run**                        |

Organization admins and owners always pass. A token without the role gets `403`: "Your token can't use AI Agents over A2A in this Environment. Use an API token or sign in as a Member with the Run role, or Read to fetch the Agent Card."

Test Creation needs more: a person, not an API token, with Test Creation access. See [Test Creation over A2A](/articles/a2a-test-creation#who-can-call-test-creation).

## Which AI Agents a caller can reach

A caller reaches an AI Agent over A2A only when the AI Agent's [access setting](/articles/ai-agent-access) lets it use the AI Agent. A **Private** AI Agent can be used only by its creator, the members linked to it and admins, so only an API token with the Admin role in the Environment can reach one. Without RBAC in your license, every caller may use every AI Agent. An AI Agent the caller may not use answers `404`, not `403`, so its existence isn't revealed.

A **hidden** AI Agent answers `404` for its card, and a message that would start a new chat is refused: "The AI Agent "_name_" is hidden in this Environment, so new chats can't use it. Continue an existing chat with its `contextId`, or ask an Environment admin to show the AI Agent again." Follow-ups in chats that already exist keep working.

Each caller sees only its own tasks: an API token sees the tasks it created, and a person sees theirs, for each AI Agent separately.

## Turns with no person behind them

Some MCP Servers act as the person who chats. An AI Agent that uses one can't run for a caller that isn't a person. Testkube refuses such a turn **before it starts**, with JSON-RPC error `-31403` that names the MCP Server. The Agent Card is still served. Its skill description states the rule in general, but not whether this AI Agent's MCP Servers trigger it.

It applies to API tokens and to [unattended requests](/articles/a2a-turns#unattended-callers), and it has two causes with different fixes:

| The MCP Server's sign-in          | When it refuses                                              | Message                                                                                                                                                                                              | Fix                                                                                                        |
| --------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Each person signs in**          | Always, for an API token or an unattended request            | "AI Agent _A_ signs in to MCP server _S_ as each person, so it can't run for an API token. Switch that server to the AI Agent's own key, or call as a signed-in person."                             | Switch the MCP Server to the AI Agent's own key, call as a signed-in person, or send the request attended. |
| **Through the identity provider** | Only when the installation has no identity provider declared | "AI Agent _A_ signs in to MCP server _S_ through your organization's identity provider, and this installation has none, so it can't run for an API token. Ask an organization admin to declare one." | An organization admin [declares an identity provider](/articles/ai-identity-provider-sign-in).             |

For an unattended request, the messages say "an unattended request" instead of "an API token," and the first ends "or send the request attended." It never applies to Test Creation.

## Audit

Every message sent and every task canceled over A2A is recorded in the [Audit log](/articles/audit-logs) with the **A2A** source, as the caller. Tools an AI Agent calls during an A2A turn are recorded as the AI Agent acting for the caller. See [Troubleshooting](/articles/a2a-troubleshooting#audit-trail).

## Model

A chat started over A2A runs on the AI Agent's default model, including a model from your own provider.
