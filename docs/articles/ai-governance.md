---
title: AI Governance
description: Control how AI is used in your Organization, from who can use each AI Agent and model to token limits, pauses, tracing and the MCP Audit log.
---

# AI Governance

AI governance gives Organization admins and owners control over how AI is used in their Organization. It covers:

- **[AI Agent access](ai-agent-access).** Who can use each AI Agent and see its chats.
- **[Model access](ai-model-access).** Which models each Member and AI Agent can use.
- **[Token limits and pauses](ai-token-limits).** How many AI tokens a Member, an AI Agent, an Environment or the Organization can use, and stopping AI at any of those levels.
- **[Token usage](ai-usage#ai-token-usage).** How many AI tokens were used, split by AI Agent, Member, model or Environment.
- **[AI tracing](ai-tracing).** OpenTelemetry traces of every AI turn, sent to your own observability tool.
- **[Evals](ai-agent-evals).** Judging the answers of an AI Agent, and disabling it when too many of its turns fail. An AI Agent disabled this way shows as paused, and resuming it re-enables it. Evals are set on each AI Agent by Environment admins.
- **[Audit log](audit-logs#ai-and-mcp-events).** Every tool call, both the ones made through MCP and the ones an AI Agent makes to its MCP Servers.

Most of it is in **Organization Management** under **AI & Governance**. Only Organization admins and owners see those pages, except **Skills**, which members and Org-wide read users can also open. Some settings sit on the thing they control, such as the **Access** card of an AI Agent or the **Token Limit** card of a Member.

![AI & Governance Agent Access page](images/ai-governance-access.png)

## Availability

| Part                                 | Needs                                          |
| ------------------------------------ | ---------------------------------------------- |
| AI Agent access and model access     | RBAC in your license                           |
| Token limits, pauses and token usage | Nothing more                                   |
| AI tracing                           | Nothing more                                   |
| **AI Audit Log**                     | Permission to see the Organization's Audit log |

Without RBAC, every member who can chat can use every AI Agent and every model, and **Agent Access** says AI Agent access needs RBAC.

On a self-hosted control plane, AI governance needs PostgreSQL, and the **AI & Governance** pages don't show without it. See [AI Governance in the configuration reference](ai-configuration#ai-governance) for what a self-hosted install needs, including the MCP encryption key.

## The AI & Governance pages

**Organization Management** groups these pages under **AI & Governance**. **Models**, **Agent Access** and **Token Limits** cover every Environment; filter by **Environment** to narrow them.

| Page              | What it shows                                                                                                                                                        | Read more                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Models            | Every model, with its provider and Environment. With RBAC, a model links to its details under that Environment's **AI & Integrations**, to see who is limited to it. | [Model access](ai-model-access#review-models-across-an-environment)    |
| Skills            | The Organization's Skills, which AI Agents and Test Bundles in every Environment can use. Select a Skill to see where it's used.                                     | [Skills](skills-for-ai-agents)                                         |
| Agent Access      | Every AI Agent and who can use it. **Edit access** changes it.                                                                                                       | [AI Agent access](ai-agent-access#review-access-across-an-environment) |
| Token Limits      | Every token limit and pause in the Organization, with tokens used and when each resets. Add, edit, pause and resume limits here.                                     | [Token limits and pauses](ai-token-limits#review-all-limits)           |
| Identity provider | The identity provider MCP Servers use to act as the person who chats, with that person's own permissions.                                                            | [Identity provider sign-in](ai-identity-provider-sign-in)              |
| Tracing           | Where the Organization's AI traces are sent: AWS CloudWatch or any OTLP endpoint.                                                                                    | [AI tracing](ai-tracing)                                               |
| AI Audit Log      | Opens the Audit log filtered to the **MCP Tool Called** event type: every tool call, the ones an AI Agent made and the ones served.                                  | [Audit log](audit-logs#ai-and-mcp-events)                              |

![AI & Governance Token Limits page](images/ai-governance-limits.png)

![AI & Governance Models page](images/ai-governance-models.png)

## Who can do what

- **Organization admins and owners** can open the AI & Governance pages and change everything on them.
- Members and Org-wide read users can see the Organization's Skills; only Organization admins and owners can change them.
- **Environment admins** can set token limits and pauses for their Environment and its AI Agents, from **AI & Integrations**. They can use every AI Agent, but can't change AI Agent access or model access.
- **The creator of an AI Agent** can make it public or private.

## Related

- [Testkube AI Overview](testkube-ai-overview)
- [AI usage, seats, and limits](ai-usage)
- [AI Agents](ai-agents)
- [Skills for AI Agents and Test Bundles](skills-for-ai-agents)
- [Testkube AI Configuration Reference](ai-configuration)
