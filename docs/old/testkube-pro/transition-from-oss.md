# Migrating from the Open Source Agent

If you have started using Testkube using the standalone Open Source Agent, you can migrate this instance to be managed
by the Testkube Control Plane instead.

To connect your Testkube Agent, you will need to modify your Testkube installation to be in Pro Agent mode.
Testkube Pro Agent is the Testkube engine for controlling your Testkube instance using the
Testkube Control Plane.

See [Deployment Architectures](/articles/install/overview) for more details.

:::info

This page is outdated. `testkube pro connect` now migrates your existing Test Workflow execution history to the Control Plane -
see [Switching Between Testkube OSS and Pro Modes](/articles/install/oss-to-cloud) for the current instructions.

:::

## Instructions

1. Run the following command which will walk you through the migration process:

```sh
testkube pro connect
```

2. [Set your CLI Context to talk to Testkube Pro](/articles/managing-cli-context.md).
