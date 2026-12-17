---
description: Tour of the Testkube Dashboard home page, covering the Organization and Environment selectors, the navigation on the left, Workflow Insights and Recent Executions.
---

# Testkube Dashboard

The **Testkube** dashboard offers a centralized user interface for managing Testkube deployments. The dashboard is part of the
Testkube Control Plane and is available after installation via local port-forwarding using the
`testkube dashboard` command or through use of the NGINX Ingress Controller. For additional information,
read [Production Installations](/articles/install/install-with-helm).

**Dashboard**:

![Testkube Dashboard](../articles/images/dashboard-overview.png)

**Testkube Sandbox** appears in the **Organization** and **Environment** drop-down list boxes near the dashboard (top left)
when you are in the [Testkube Sandbox](/articles/environment-management#testkube-sandbox-environment) environment. When you are not in this environment, these fields display and list your
company-related **Organization** and **Environment**, respectively. You can select the arrows associated
with each to view a list of options, allowing you to change these selections. **Insights** in the navigation opens
[visual analytics](/articles/test-insights) specific to system performance and test results.

:::info
For additional information on how to manage your Testkube instance, read [Organizations](/articles/organization-management) and [Environments](/articles/environment-management).
:::

The navigation on the left contains:

- [Overview](/articles/testkube-dashboard-explore)
- [Chats](/articles/using-ai-agents)
- [Executions](../articles/testkube-dashboard-executions.md)
- [Insights](/articles/test-insights)
- [Test Catalog](/articles/ai-test-creation-getting-started)
- [Test Workflows](/articles/testkube-dashboard-workflows-overview), with **Test Workflow Templates** inside it
- **Quality Gates**
- [Events & Triggers](/articles/integrations-dashboard-explore)
- [AI & Integrations](/articles/testkube-ai-overview)
- [Status Page](/articles/status-pages)
- [Environment settings](/articles/settings-dashboard-explore)

Items for features that are off in your Organization or Environment, such as Chats, Test Catalog or Quality Gates, are
hidden. **Status Page** appears once a Status Page is published.

## Environment Overview

**Workflow Insights** (top middle) provides an overview of the **Environment** you selected and includes:

- **Pass/Fail Ratio**
- **Failed Executions**
- **Total Executions**

The dashboard (center) contains a scrollable list of your **Recent Executions**. Selecting an Execution
provides access to its corresponding [Execution Details](testkube-dashboard-execution-details).
