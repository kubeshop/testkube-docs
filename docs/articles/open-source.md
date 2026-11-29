---
description: What the open source Standalone Runner does without a Control Plane, with links to getting started, the feature comparison, migrating to Commercial and MIT/TCL licensing.
---

# Testkube Open Source

The Testkube Runner is 100% Open Source. [Deployed in standalone mode](install/standalone-agent), without the commercial
Control Plane, it runs any test from any testing tool as a Test Workflow inside your own cluster, reacts to Kubernetes
events, and collects the logs and artifacts of every execution.

When testing scales beyond one cluster or one team, keep the Runner you already run and add the Control Plane: it brings
the Dashboard, multi-cluster and parallel execution, Insights, access control and Testkube AI, with nothing to rewrite -
see [Migrating from OSS to Commercial](#migrating-from-oss-to-commercial).

You can interact with the Standalone Runner through the [Testkube CLI](install/cli) or directly via the [Runner API](/openapi/overview#agent-api).

- Check out [Getting Started](/articles/getting-started-with-open-source) on how to quickly set up your first Test Workflows.
- Read more about [Test Workflows](/articles/test-workflows) to learn how to run any type of test with Testkube.
- Head over to the [Examples & Guides](/articles/examples/overview) for sample Test Workflows with popular testing tools.
- View an execution in the dashboard [Viewing Open Source Execution Results in the Cloud](/articles/viewing-oss-executions).
- Check out the [Getting Started with Testkube Open Source](https://testkube.io/blog/getting-started-with-testkube-open-source) blogpost to further see how you can use the Standalone Runner with GitHub Actions
- Go through the [CLI Reference](/cli/testkube) to see available CLI commands.
- Head over to the [Testkube Slack](https://bit.ly/testkube-slack) to ask questions and get answers.

:::tip
See the [Feature Comparison](/articles/install/feature-comparison) to understand the differences in functionality between using
the Testkube Runner in Standalone and Connected modes.
:::

## Open Source Functionality Overview

As described in the [Standalone Runner Overview](/articles/install/standalone-agent#running-in-standalone-mode), in standalone mode the runner

- Manages all Testkube Resources as CRDs in the cluster/namespace where it is deployed.
- Schedules and executes your Test Workflows and collects execution logs and artifacts into configured PostgreSQL, and S3-compatible storage.
- Listens to Kubernetes Events for Event Triggers.
- Emits Webhooks and CDEvents as configured.

:::note
When connected to a Control Plane (v2.7+), these responsibilities are distributed across specialized
[Runner capabilities](/articles/agents-overview): Runner, Listener, GitOps, and Webhook. Resources
are stored in the Control Plane rather than as CRDs - [Read More](/articles/testkube-resource-management).
:::

![Standalone Runner Overview](images/standalone-agent.png)

## Migrating from OSS to Commercial

Migrating from a Standalone Runner deployment to utilizing the Testkube Control Plane is described
at [Connecting to the Testkube Control Plane](/articles/install/standalone-agent#connecting-to-the-testkube-control-plane).

## Open Source Licensing

The source-code for the runner is available in the [Testkube GitHub repo](https://github.com/kubeshop/testkube)
and is dual-licensed under the MIT license and the Testkube Community License (TCL).
Read more in our [Open Source Licensing FAQ](testkube-licensing-FAQ).
