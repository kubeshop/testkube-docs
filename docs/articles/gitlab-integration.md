---
title: GitLab Integration
description: Run Test Workflows on merge requests, branch pushes, tags, and releases and report the results to GitLab.
slug: /articles/gitlab-integration
---

<!-- Before publishing, confirm production Cloud availability and update the version requirements to the first supported stable self-hosted release. -->

# GitLab Integration

Connect a GitLab project to a Testkube environment to run Test Workflows on merge requests, branch pushes, tag creation, or release creation. Testkube posts commit statuses. For merge requests, it also updates a comment with results, links to executions, and an optional AI summary.

![GitLab Repositories in Testkube showing an enabled demo project, two workflows, and a received webhook delivery](../img/gitlab-integration/overview.jpg)

To call Testkube from a GitLab CI job, see [Testkube GitLab CI](/articles/gitlab).

## Before you start

- A Testkube environment with a connected [Runner](/articles/agents-overview).
- A Testkube organization Admin or Owner to set up the GitLab connection, and an environment Admin to manage the repository integration.
- For self-hosted Testkube, set `global.features.gitIntegration: true` in your Control Plane Helm values. The default Helm values hide **GitLab Repositories** in the dashboard.
- The **Maintainer** or **Owner** role in GitLab to create a project webhook. Group webhooks require the group **Owner** role. See [GitLab webhook prerequisites](https://docs.gitlab.com/user/project/integrations/webhooks/#create-a-webhook).

:::warning Version requirements
Generated workflows and workflows using `authType: gitlab` require a Control Plane that supports GitLab checkout and Runner **2.16.0-rc.1** or later. Runner **2.15.3** lacks support for this checkout method.
:::

## Connect GitLab

Open **Organization Management > Git integrations > GitLab** and select **Connect GitLab**.

1. Choose **OAuth**, enter your GitLab instance URL, select **Enable Testkube**, and copy the **Callback URL**.
2. In GitLab, create a [confidential OAuth application](https://docs.gitlab.com/integration/oauth_provider/) with that redirect URI and the `api`, `read_api`, and `write_repository` scopes.
3. Enter the **Application ID** and **Client secret** in Testkube. Select **Connect with OAuth** and authorize the application.
4. Under **Repositories**, turn on **Repository access** for your project.

For an existing OAuth connection, add the `api` scope to its GitLab application and select **Upgrade GitLab access** in Testkube. You can also connect with a GitLab access token that has the `api` scope and access to the project. GitLab grants the `api` scope across the projects and groups accessible to the authorizing account. Testkube uses the repositories you enable.

## Connect a repository

In your environment, open **Events & Triggers > GitLab Repositories** and select **Add repository**. Pick the connection and project, then choose how to add Test Workflows.

- **Select an existing Test Workflow** to run it with its own checkout settings.
- **Scan the repository** to generate workflows from tests on the default branch. Review the generated commands and Runner selection before using them.

Select **Edit triggers** to choose [when to run the workflows](#what-triggers-a-run). For a repository scan, the settings apply only to newly detected workflows. Review the selection and select **Connect**.

To add another workflow later, select **Connected Test Workflows > Add Test Workflow**.

![The workflow picker showing the default Merge requests trigger and the Edit triggers button for the selected workflow](../img/gitlab-integration/workflow-picker.jpg)

To run an existing workflow against the commit that triggered the run, declare a string `revision` parameter under `spec.config` and set `spec.content.git.revision` to `{{ config.revision }}`. Testkube supplies the commit SHA. Use `authType: gitlab` to let Testkube provide checkout credentials for the connected project.

## Configure the webhook

1. In the repository's **Webhook** tab, select **Create webhook**. Choose **Project webhook**, or use a **Group webhook** for multiple projects on the same GitLab connection and Testkube environment.
2. Choose it under **Webhook for this project** and select **Save changes**. Expand **Webhook URL and secret**.
3. In GitLab, go to **Settings > Webhooks** and paste the Testkube URL and secret token. To use a [GitLab signing token](https://docs.gitlab.com/user/project/integrations/webhooks/#signing-tokens), provide that token under **Use an existing secret or signing token** when creating the webhook in Testkube.
4. Enable the GitLab events your workflows need. Choose **Merge request events** for merge requests, **Comments** for `@testkube`, **Push events** for branches, **Tag push events** for tags, and **Releases** for releases. Leave SSL verification enabled and save.

If you already have a webhook, keep its URL and token. Edit the event selections in GitLab and enable the corresponding triggers in Testkube. Enabling delivery alone leaves existing workflows unchanged.

![Webhook settings showing the project webhook selection and the collapsed URL and secret section](../img/gitlab-integration/webhook-settings.jpg)

Once Testkube receives a delivery, the repository list shows **Delivery received**.

## What triggers a run

Under **Connected Test Workflows**, select **Edit triggers** from the workflow's three-dot menu. Choose the events and filters, then select **Save**. Check the **Triggers** column to review your settings.

New workflows start with only **Merge requests** selected. An enabled event with empty filters matches every eligible event of that kind. Clear a checkbox to turn off that event. Clear all four to stop automatic runs for that workflow.

In the example below, the **Branch pushes** rule matches a push to `feature/payments` that changes `payments/api.go`. It skips a push that changes only `payments/docs/README.md`. The **Merge requests** rule has its own filters, so a merge request targeting `main` can still start a run.

![Trigger editor for payments-integration-tests with merge requests targeting main, filtered branch pushes, version tags, and releases enabled](../img/gitlab-integration/workflow-triggers.png)

| Trigger          | When the workflow runs                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Merge requests   | Someone opens or reopens a non-draft merge request, marks it ready for review, or pushes a commit to it. Filter by action, target branch, and changed paths. |
| Branch pushes    | A push matches the branch and path filters. For example, include `feature/*` and `payments/**` and ignore `payments/docs/**`.                                |
| Tag creation     | A new tag matches the tag patterns. For example, include `v*` and ignore `v*-rc*`.                                                                           |
| Release creation | GitLab sends a release event with the `create` action. Testkube resolves the release tag to its commit. It ignores `update` and `delete` actions.            |

An active project member with **Developer** access or higher can post a new `@testkube` comment on an open, non-draft merge request. The comment counts as **Updated** and uses the same branch and path filters. Testkube ignores merge requests from forks, edits to comments, and branch or tag deletions.

For pushes to existing branches, Testkube compares the commits before and after the push, even when GitLab omits commits from a large webhook. For new branches it uses the changed paths in the webhook. If GitLab provides incomplete data and Testkube cannot evaluate a path filter for that branch, the entire push event fails. No workflows run for that push, including workflows without path filters.

For example, suppose one workflow runs on every push to `main` and another runs only when files under `payments/` change. If GitLab cannot provide the changed paths for a push to `main`, neither workflow runs. Each new push evaluates only its own changes. To trigger the second workflow, push another change under `payments/`.

### How many runs to expect

Each matching event starts its own run. If a workflow subscribes to both branch pushes and merge requests, pushing a commit to an open merge request can start **two runs** of that workflow. Creating a tag and then a release for that tag can also start two runs. A retry of the same delivery starts no additional runs.

Open **Event history** to see which event started each run. In this example, the push to `feature/payments`, the tag `v3`, and the release `v3` each have a separate row for commit `c384edf0`.

![Event history with separate push, tag, and release events for the same commit alongside merge requests](../img/gitlab-integration/event-history.jpg)

Select the execution count for the release, then select a workflow. In the execution details, follow **v3 @ c384edf0** to inspect the code that ran or **Release v3** to view the release in GitLab.

![Execution details with links to commit c384edf0 and release v3 in GitLab](../img/gitlab-integration/release-source.png)

## Results on GitLab

Testkube reports results on the event commit. Only merge request runs update a merge request comment. From the comment, open a workflow result to see its logs in Testkube. When AI analysis is available, use **Continue analysis in Testkube** to open the conversation.

## Configuration

### Merge request feedback

Under **Content configuration**, choose **Condensed** for a short result with collapsible workflow details or **Detailed** for the phase breakdown, workflow timings, and full AI summary. **Detailed** is the default.

**Run as silent executions** skips Testkube execution webhooks, insights, health, metrics, and CDEvents. GitLab still receives statuses and comments.

![Content configuration showing Condensed and Detailed feedback and the silent executions checkbox](../img/gitlab-integration/content-configuration.jpg)

### AI summary

Under **AI Configuration**, enable AI analysis and select an agent and model. Choose **On fail or abort** to analyze unsuccessful runs or **Always** to include successful runs.

![AI Configuration showing the agent, model, and analysis conditions](../img/gitlab-integration/ai-configuration.jpg)

### Enable or disable the GitLab integration

Use **General** to disable the GitLab integration. This stops new runs and cancels active ones. You can enable it again when at least one workflow is connected.

## Generated workflows

Open **Connected Test Workflows** to see the triggers for each linked and generated workflow. To scan again, choose the scan option under **Add Test Workflow**. Existing workflows keep their trigger settings.

![Connected Test Workflows showing linked workflows and a generated Go workflow that runs on release creation](../img/gitlab-integration/connected-workflows.jpg)

Rescanning replaces managed workflow definitions, including custom Runner targeting. Set the workflow annotation `testkube.io/git-integration-managed: "false"` to preserve your edits on future scans.

## Troubleshooting

- **The project is missing from the picker.** Check that the GitLab connection has API write access and that the project is enabled under **Repositories**.
- **The repository is awaiting a webhook.** Check the URL, token, and enabled events in GitLab's **Recent events**. Check **Event history** in Testkube for the resulting run.
- **The checkout fails or uses the wrong commit.** Verify the Runner supports GitLab checkout and that the workflow uses `{{ config.revision }}`. Testkube supplies GitLab checkout credentials during integration runs.
