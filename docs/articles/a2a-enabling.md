---
title: Enabling A2A
description: Turn on A2A for a deployment, an organization and each AI Agent, including GitOps-owned AI Agents, check what A2A needs to run, and find the A2A URL of an AI Agent or of Test Creation.
---

# Enabling A2A

A2A is off by default at every level. An AI Agent answers over A2A only when all of these are on:

1. **The deployment** serves A2A.
2. **The organization** has A2A turned on in its Product Features.
3. **The AI Agent** has A2A turned on.

Test Creation has no switch of its own. It answers over A2A once the deployment and the organization have A2A on, as long as its own requirements are met. See [Test Creation over A2A](/articles/a2a-test-creation#requirements).

## 1. Turn on A2A for the deployment

On Testkube Cloud, A2A is already served, so skip this step.

On a self-hosted install, set the Helm value:

```yaml title="values.yaml"
testkube-cloud-api:
  api:
    features:
      a2aEnabled: true
```

This sets `A2A_ENABLED=true` on the Testkube API. Its default is `false`.

### What A2A needs on a self-hosted install

| Requirement             | Why                                                                                                       | What happens without it                                                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PostgreSQL**          | A2A tasks are stored in PostgreSQL.                                                                       | On MongoDB, A2A isn't served: every A2A URL answers `404`, and the dashboard hides the A2A switches. To move, see [MongoDB to PostgreSQL](/articles/convert). |
| **The AI service**      | Turns run in the AI service. See [Enabling AI](/articles/ai-enabling).                                    | Every A2A URL answers `404`, and the organization's A2A switch is hidden.                                                                                     |
| **`API_BASE_URL`**      | The Agent Card, `status.a2a.url` and the OAuth discovery documents are built from the public API address. | The Agent Card answers `404`, but calls still work. See the warning below.                                                                                    |
| **`DASHBOARD_ADDRESS`** | OAuth sign-in sends the person to a consent page in the dashboard.                                        | OAuth sign-in fails with "sign-in is not configured on this server," and the dashboard offers API tokens only. API tokens still work.                         |

The Helm chart fills in `AI_SERVICE_URL`, `API_BASE_URL` and `DASHBOARD_ADDRESS` from `global.domain`, so the failures in the last column come up only when you set these yourself. With the chart's defaults, an AI service that isn't running makes turns fail instead of answering `404`.

:::warning A missing `API_BASE_URL` hides the card only
Without `API_BASE_URL`, the Agent Card answers `404` while JSON-RPC calls keep working. A deployment can then serve turns to clients that already know the URL, while every client that starts by fetching the card fails at discovery. The API logs a warning at startup: "A2A_ENABLED is on without API_BASE_URL: Agent Cards are not served, since their URL comes from API_BASE_URL only. Set API_BASE_URL to the public API URL."
:::

## 2. Turn on A2A for the organization

1. Open **Organization Settings** → **Product Features**.
2. Turn **A2A** on.

Organization admins and owners can change it. The toggle appears only when the deployment serves A2A, runs on PostgreSQL and has the AI service configured.

This one switch governs both AI Agents and Test Creation in every Environment of the organization. Turning it off stops A2A for all of them, without changing the A2A setting of each AI Agent. If Testkube can't read the setting, it treats A2A as off.

## 3. Turn on A2A for an AI Agent

:::note
The paths on this page follow the navigation menu of Testkube 2.17. In Testkube 2.16, **AI Agents** and **Test Catalog** are under **AI Settings**.
:::

1. Open the Environment, then **AI & Integrations** → **AI Agents**.
2. Open the AI Agent and go to its **Settings** tab.
3. Turn on the switch in the header of the **A2A** section.

Environment admins, organization admins and owners can change it, and built-in AI Agents can be turned on too. Every AI Agent starts with A2A off.

When the organization has A2A off, the section says "A2A is turned off for this organization. An organization admin can turn it on under Product features in the organization settings."

### GitOps-owned AI Agents

When a GitOps runner owns an AI Agent, the dashboard switch is locked, and its tooltip says "A2A for this AI Agent is controlled by the GitOps sync. Change `spec.a2a.enabled` in Git." Turn A2A on in the AI Agent's manifest instead:

```yaml title="ai-agent.yaml"
spec:
  a2a:
    enabled: true
```

A manifest without a `spec.a2a` block turns A2A off for that AI Agent. Exports always include `spec.a2a.enabled`.

When A2A is on for the AI Agent and the deployment has `A2A_ENABLED` and `API_BASE_URL` set, the AI Agent's A2A URL comes back on `status.a2a.url`. That field doesn't check the organization switch or PostgreSQL, so a URL there can still answer `404`: check **Product Features** too.

## Find the A2A URL

### An AI Agent

The **A2A** section of the AI Agent shows its **A2A URL**, read-only with a copy button, once A2A is on for the organization and the AI Agent. Above the URL, the section says how to connect:

- "Connect with an API token that has the Run role, or sign in through OAuth with the scope `a2a:full`. OAuth clients find the sign-in addresses from the A2A URL."
- On an installation where OAuth sign-in can't complete, only the first part: "Connect with an API token that has the Run role."

When A2A is off for the AI Agent, the section says "A2A is off for this AI Agent. Turn it on to show its URL." For a GitOps-owned AI Agent it says "A2A is off for this AI Agent. Set `spec.a2a.enabled` to true in Git to show its URL."

The OAuth sign-in addresses aren't listed in the dashboard. Clients find them from the A2A URL itself: see [Authentication and access](/articles/a2a-authentication#how-oauth-clients-find-the-sign-in-addresses).

### Test Creation

1. Open the Environment, then **AI & Integrations** → **Test Catalog**.
2. Copy the **Test Creation A2A URL** from the **Test Creation over A2A** card.

The URL is the same for every Test Bundle in the Environment: it ends in `/a2a/agents/test-creation`. The **Test Catalog** tab is there when your plan includes Test Authoring. When the organization has A2A off, the card shows how to turn it on instead of the URL. When the organization has A2A on and your plan includes Test Authoring, each AI Agent's **A2A** section also links to it: "Test Creation has its own A2A URL, in Test Catalog."

## Next steps

- [Authentication and access](/articles/a2a-authentication): give your client a token, or sign it in.
- [Turns and tasks](/articles/a2a-turns): send the first message.
