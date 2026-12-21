/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

const agentRedocSidebar = require("./src/openapi/agent/redoc-sidebar");
const cloudRedocSidebar = require("./src/openapi/cloud/redoc-sidebar");

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  main: [
    {
      type: "doc",
      label: "Welcome!",
      id: "index",
    },
    {
      type: "doc",
      label: "Open Source",
      id: "articles/open-source",
    },
    {
      type: "category",
      label: "Quickstart",
      items: [
        {
          type: "doc",
          label: "Testkube Open Source",
          id: "articles/getting-started-with-open-source",
        },
        {
          type: "category",
          label: "Testkube Commercial",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/tutorial/quickstart/overview",
            },
            {
              type: "doc",
              label: "Individual Evaluation",
              id: "articles/tutorial/quickstart/individual-evaluation",
            },
            {
              type: "doc",
              label: "Troubleshoot the Local Trial",
              id: "articles/tutorial/quickstart/troubleshoot-local-trial",
            },
            {
              type: "doc",
              label: "Team Evaluation",
              id: "articles/tutorial/quickstart/team-evaluation",
            },
            {
              type: "doc",
              label: "Enterprise POC",
              id: "articles/tutorial/quickstart/enterprise-poc",
            },
          ],
        },
      ],
    },

    {
      type: "category",
      label: "Installation",
      items: [
        {
          type: "doc",
          label: "Overview",
          id: "articles/install/overview",
        },
        {
          type: "category",
          label: "Standalone Runner",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/install/standalone-agent",
            },
            {
              type: "doc",
              label: "Feature Comparison",
              id: "articles/install/feature-comparison",
            },
            {
              type: "doc",
              label: "Local Kubernetes Install",
              id: "articles/install/quickstart-no-k8s",
            },
            {
              type: "doc",
              label: "MongoDB to PostgreSQL Migration (Standalone Agent)",
              id: "articles/install/mongo-to-postgres-migration",
            },
            {
              type: "doc",
              label: "Switching to Cloud",
              id: "articles/install/oss-to-cloud",
            },
          ],
        },
        {
          type: "category",
          label: "On-Prem Control Plane",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "category",
              label: "Introductory Guides",
              items: [
                {
                  type: "doc",
                  label: "Base Install",
                  id: "articles/install/install-with-helm",
                },
                {
                  type: "doc",
                  label: "Custom Installation",
                  id: "articles/install/advanced-install",
                },
              ],
            },
            {
              type: "category",
              label: "Advanced Guides",
              items: [
                {
                  type: "doc",
                  label: "SSO / Identity Provides",
                  id: "articles/auth",
                },
                {
                  type: "doc",
                  label: "S3 with IAM Authentication",
                  id: "articles/install/s3-storage",
                },
                {
                  type: "doc",
                  label: "Using Istio",
                  id: "articles/istio",
                },
                {
                  type: "doc",
                  label: "Using Vault",
                  id: "articles/vault-install",
                },
                {
                  type: "doc",
                  label: "Using a Private CA",
                  id: "articles/private-ca",
                },
                {
                  type: "doc",
                  label: "Using an external MongoDB",
                  id: "articles/mongodb-administration",
                },
                {
                  type: "doc",
                  label: "Offline usage export",
                  id: "articles/usage-export-job",
                },
                {
                  type: "doc",
                  label: "High Availability Configuration",
                  id: "articles/ha",
                },
                {
                  type: "doc",
                  label: "Pod Security Standards",
                  id: "articles/pod-security-standards",
                },
                {
                  type: "doc",
                  label: "Deploying on OpenShift",
                  id: "articles/deploying-on-openshift",
                },
                {
                  type: "doc",
                  label: "Deploying on AWS EKS",
                  id: "articles/install/deploy-on-aws-eks",
                },
                {
                  type: "doc",
                  label: "Repackaging Testkube",
                  id: "articles/repackaging-testkube",
                },
                {
                  type: "doc",
                  label: "Using Global Parameters",
                  id: "articles/global-parameters-in-testkube-helm-charts",
                },
                {
                  type: "doc",
                  label: "Air-Gapped & Offline Install",
                  id: "articles/install/air-gapped",
                },
                {
                  type: "doc",
                  label: "Image Inventory",
                  id: "articles/inventory/images",
                },
                {
                  type: "doc",
                  label: "Distributed Tracing",
                  id: "articles/tracing",
                },
                {
                  type: "doc",
                  label: "Mongo to Postgres Migration",
                  id: "articles/convert",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Cloud Control Plane",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/install/cloud-overview",
            },
            {
              type: "doc",
              label: "Custom SSO",
              id: "articles/custom-sso",
            },
          ],
        },
        {
          type: "category",
          label: "Upgrade & Uninstall",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/upgrade-uninstall",
            },
            {
              type: "doc",
              label: "Post-Upgrade Runbook",
              id: "articles/post-upgrade-runbook",
            },
          ],
        },
        "articles/install/faq",
      ],
    },
    {
      type: "category",
      label: "Core Concepts",
      items: [
        "articles/testing-pipeline",
        "articles/defining-tests",
        "articles/triggering-tests",
        "articles/running-scaling-tests",
        "articles/troubleshooting-tests",
        "articles/analyzing-results",
      ],
    },
    {
      type: "category",
      label: "Using Testkube",
      link: {
        type: "doc",
        id: "articles/using-testkube",
      },
      items: [
        {
          type: "category",
          label: "Test Workflows",
          items: [
            { type: "doc", label: "Overview", id: "articles/test-workflows" },
            {
              type: "doc",
              label: "Interactive Walkthrough",
              id: "articles/testworkflows-showcase",
            },

            {
              type: "doc",
              label: "Basic Examples",
              id: "articles/test-workflows-examples-basics",
            },
            {
              type: "doc",
              label: "Running Workflows",
              id: "articles/test-workflows-running",
            },
            {
              type: "doc",
              label: "CLI Commands",
              id: "articles/test-workflows-creating",
            },
            {
              type: "doc",
              label: "Content",
              id: "articles/test-workflows-content",
            },
            {
              type: "doc",
              label: "Finding Your Git Provider Token",
              id: "articles/git-provider-tokens",
            },
            {
              type: "doc",
              label: "Sharing Data Between Steps",
              id: "articles/test-workflows-step-sharing",
            },
            {
              type: "doc",
              label: "Sharing Data Between Executions",
              id: "articles/test-workflows-execution-sharing",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Rerunning Failed Tests",
              id: "articles/test-workflows-rerun",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Artifacts",
              id: "articles/test-workflows-artifacts",
            },
            {
              type: "doc",
              label: "Dependency Caching",
              id: "articles/test-workflows-dependency-cache",
            },
            {
              type: "doc",
              label: "Expression Language",
              id: "articles/test-workflows-expressions",
            },
            {
              type: "doc",
              label: "Parameterization",
              id: "articles/test-workflows-examples-configuration",
            },
            {
              type: "doc",
              label: "Services",
              id: "articles/test-workflows-services",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Parallelization",
              id: "articles/test-workflows-parallel",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Sharding & Matrix Params",
              id: "articles/test-workflows-matrix-and-sharding",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Concurrency & Queueing",
              id: "articles/test-workflows-concurrency-queueing",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Timeouts",
              id: "articles/test-workflows-timeouts",
            },
            {
              type: "doc",
              label: "Failure Reasons",
              id: "articles/test-workflows-failure-reasons",
            },
            {
              type: "doc",
              label: "Job & Pod Configuration",
              id: "articles/test-workflows-job-and-pod",
            },
            {
              type: "doc",
              label: "Kubernetes API Access & Pod Security",
              id: "articles/test-workflows-kubernetes-api-access",
            },
            {
              type: "doc",
              label: "Execution Tags",
              id: "articles/execution-tags",
            },
            {
              type: "doc",
              label: "Workflow Orchestration",
              id: "articles/test-workflows-test-suites",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Tests and Test Suites Migration",
              id: "articles/test-workflow-migration",
            },
            {
              type: "doc",
              label: "Test Workflow Templates",
              id: "articles/test-workflow-templates",
            },
            {
              type: "doc",
              label: "High-level Architecture",
              id: "articles/test-workflows-high-level-architecture",
            },
            {
              type: "doc",
              label: "View Executions",
              id: "articles/viewing-oss-executions",
            },
            {
              type: "doc",
              label: "Workflow Best Practices",
              id: "articles/test-workflows-best-practices",
            },
            {
              type: "category",
              label: "Cookbook",
              items: [
                {
                  type: "doc",
                  label: "Using Vault",
                  id: "articles/vault",
                },
                {
                  type: "doc",
                  label: "Capturing Application Logs",
                  id: "articles/tw-capture-logs",
                },
                {
                  type: "doc",
                  label: "Remote Workflow Execution",
                  id: "articles/remote-workflow-execution",
                },
                {
                  type: "doc",
                  label: "Uploading Artifacts to Custom S3 Bucket",
                  id: "articles/custom-minio-artifact-upload",
                },
                {
                  type: "doc",
                  label: "Enforcing Workflow Policies",
                  id: "articles/enforcing-workflow-policies",
                },
                {
                  type: "doc",
                  label: "Looping Test Workflow Executions from Workflows",
                  id: "articles/loop-execution-workflows",
                },
                {
                  type: "doc",
                  label: "Creating your own Workflow Templates",
                  id: "articles/examples/create-your-own-examples",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Triggering Test Workflows",
          collapsible: true,
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/triggering-overview",
            },
            {
              type: "doc",
              label: "From CI/CD",
              id: "articles/cicd-overview",
            },
            {
              type: "doc",
              label: "Kubernetes Events",
              id: "articles/test-triggers",
            },
            {
              type: "doc",
              label: "Scheduled Execution",
              id: "articles/scheduling-tests",
            },
            {
              type: "doc",
              label: "Execution CRDs",
              id: "articles/test-executions",
            },
            {
              type: "doc",
              label: "Git Events",
              id: "articles/git-triggers",
            },
            {
              type: "doc",
              label: "HTTP Events",
              id: "articles/http-triggers",
            },
          ],
        },
        {
          type: "category",
          label: "Testkube CLI",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/cli",
            },
            {
              type: "doc",
              label: "Installing the CLI",
              id: "articles/install/cli",
            },
            {
              type: "doc",
              label: "Managing CLI Context",
              id: "articles/managing-cli-context",
            },
            {
              type: "doc",
              label: "Docker CLI",
              id: "articles/testkube-cli-docker",
            },
          ],
        },
        {
          type: "category",
          label: "Testkube Dashboard",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/testkube-dashboard-explore",
            },
            {
              type: "category",
              label: "Workflows",
              collapsed: false,
              items: [
                {
                  type: "doc",
                  label: "Workflows Overview",
                  id: "articles/testkube-dashboard-workflows-overview",
                },
                {
                  type: "doc",
                  label: "Workflow Wizard",
                  id: "articles/test-workflows-create-wizard",
                },
                {
                  type: "doc",
                  label: "Workflow Details",
                  id: "articles/testkube-dashboard-workflow-details",
                },
                {
                  type: "doc",
                  label: "Workflow Editor",
                  id: "articles/testkube-dashboard-workflow-editor",
                },
                {
                  type: "doc",
                  label: "Execution Details",
                  id: "articles/testkube-dashboard-execution-details",
                },
                {
                  type: "doc",
                  label: "Workflow Templates",
                  id: "articles/testkube-dashboard-workflows-templates",
                },
              ],
            },
            {
              type: "doc",
              label: "Executions",
              id: "articles/testkube-dashboard-executions",
            },
            {
              type: "category",
              label: "Integrations",
              collapsed: false,
              items: [
                {
                  type: "doc",
                  label: "Overview",
                  id: "articles/integrations-dashboard-explore",
                },
                {
                  type: "doc",
                  label: "Triggers",
                  id: "articles/integrations-triggers",
                },
                {
                  type: "doc",
                  label: "Webhooks",
                  id: "articles/integrations-webhooks",
                },
                {
                  type: "doc",
                  label: "Github App Auth",
                  id: "articles/github-app-auth",
                },
              ],
            },
            {
              type: "doc",
              label: "Custom Views",
              id: "articles/testkube-dashboard-custom-views",
            },
            {
              type: "doc",
              label: "Global Settings",
              id: "articles/settings-dashboard-explore",
            },
          ],
        },
        {
          type: "category",
          label: "Testkube Environments",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/environment-management",
            },
            {
              type: "doc",
              label: "Testkube Runners",
              id: "articles/agents-overview",
            },
            {
              type: "doc",
              label: "Runner Helm Chart",
              id: "articles/multi-agent-runner-helm-chart",
            },
            {
              type: "doc",
              label: "Sandboxed Container Runtime",
              id: "articles/test-workflows-sandboxed-runtime",
            },
            {
              type: "doc",
              label: "Runner CLI Commands",
              id: "articles/multi-agent-cli",
            },
          ],
        },
        {
          type: "category",
          label: "Working with Results",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/results-overview",
            },
            {
              type: "doc",
              label: "Workflow Health & Flakiness",
              id: "articles/workflow-health",
            },
            {
              type: "category",
              label: "Individual Execution Results",
              collapsed: false,
              items: [
                "articles/logs-and-artifacts",
                {
                  type: "doc",
                  label: "Log Highlighting",
                  id: "articles/log-highlighting",
                },
                {
                  type: "doc",
                  label: "JUnit Reports",
                  id: "articles/test-workflows-reports",
                },
                {
                  type: "doc",
                  label: "Resource Usage",
                  id: "articles/resource-metrics",
                },
                {
                  type: "doc",
                  label: "AI Analysis",
                  id: "articles/AI-test-insights",
                },
              ],
            },
            {
              type: "category",
              label: "Aggregated Results - Insights",
              collapsed: false,
              items: [
                {
                  type: "doc",
                  label: "Overview",
                  id: "articles/test-insights",
                },
                {
                  type: "doc",
                  label: "Functional Metrics",
                  id: "articles/functional-metrics-in-insights",
                },
                {
                  type: "doc",
                  label: "Performance Metrics",
                  id: "articles/performance-metrics-in-insights",
                },
                {
                  type: "doc",
                  label: "Resource Metrics",
                  id: "articles/resource-metrics-in-insights",
                },
                {
                  type: "doc",
                  label: "Custom Metrics",
                  id: "articles/custom-metrics-in-insights",
                },
              ],
            },
            {
              type: "doc",
              label: "Status Pages",
              id: "articles/status-pages",
            },
            {
              type: "doc",
              label: "Quality Gates",
              id: "articles/quality-gates",
            },
          ],
        },
        {
          type: "category",
          label: "Administration",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/administration-overview",
            },
            {
              type: "doc",
              label: "Organizations",
              id: "articles/organization-management",
            },
            {
              type: "doc",
              label: "Members",
              id: "articles/member-management",
            },
            {
              type: "doc",
              label: "Teams",
              id: "articles/teams",
            },
            {
              type: "doc",
              label: "Resource Groups",
              id: "articles/resource-groups",
            },
            {
              type: "doc",
              label: "Resource Access Mgmt",
              id: "articles/resource-access-management",
            },
            {
              type: "doc",
              label: "API Tokens",
              id: "articles/api-token-management",
            },
            {
              type: "doc",
              label: "Audit Logs",
              id: "articles/audit-logs",
            },
            {
              type: "doc",
              label: "Credential Management",
              id: "articles/credential-management",
            },
            {
              type: "doc",
              label: "Maintenance Modes",
              id: "articles/maintenance-modes",
            },
          ],
        },
        {
          type: "category",
          label: "Testkube AI",
          className: "sidebar-commercial-category",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/testkube-ai-overview",
            },
            {
              type: "doc",
              label: "Usage, seats, and limits",
              id: "articles/ai-usage",
            },
            {
              type: "doc",
              label: "Configuration",
              id: "articles/ai-enabling",
            },
            {
              type: "category",
              label: "AI Governance",
              items: [
                {
                  type: "doc",
                  label: "Overview",
                  id: "articles/ai-governance",
                },
                {
                  type: "doc",
                  label: "AI Agent Access",
                  id: "articles/ai-agent-access",
                },
                {
                  type: "doc",
                  label: "Model Access",
                  id: "articles/ai-model-access",
                },
                {
                  type: "doc",
                  label: "Token Limits and Pauses",
                  id: "articles/ai-token-limits",
                },
                {
                  type: "doc",
                  label: "AI tracing",
                  id: "articles/ai-tracing",
                },
              ],
            },
            {
              type: "category",
              label: "AI Test Creation",
              items: [
                {
                  type: "doc",
                  label: "Create your first test with AI",
                  id: "articles/ai-test-creation-getting-started",
                },
                {
                  type: "doc",
                  label: "Work with a GitHub repository",
                  id: "articles/ai-test-creation-github",
                },
                {
                  type: "doc",
                  label: "Work with a GitLab repository",
                  id: "articles/ai-test-creation-gitlab",
                },
                {
                  type: "doc",
                  label: "Work with Test Bundles and multiple chats",
                  id: "articles/ai-test-creation-test-bundles",
                },
                {
                  type: "doc",
                  label: "Installation reference",
                  id: "articles/ai-test-creation",
                },
              ],
            },
            {
              type: "doc",
              label: "AI Assistant",
              id: "articles/ai-assistant-overview",
            },
            {
              type: "category",
              label: "AI Agents",
              items: [
                {
                  type: "doc",
                  label: "Overview",
                  id: "articles/ai-agents",
                },
                {
                  type: "doc",
                  label: "AI Agent Chats",
                  id: "articles/using-ai-agents",
                },
                {
                  type: "doc",
                  label: "Defining AI Agents",
                  id: "articles/defining-ai-agents",
                },
                {
                  type: "doc",
                  label: "Connected MCP Servers",
                  id: "articles/mcp-servers-for-ai-agents",
                },
                {
                  type: "doc",
                  label: "Skills",
                  id: "articles/skills-for-ai-agents",
                },
                {
                  type: "doc",
                  label: "Identity Provider Sign-in",
                  id: "articles/ai-identity-provider-sign-in",
                },
                {
                  type: "doc",
                  label: "PingFederate Recipe",
                  id: "articles/ai-identity-provider-pingfederate",
                },
                {
                  type: "doc",
                  label: "Configuring AI Models",
                  id: "articles/ai-models",
                },
                {
                  type: "doc",
                  label: "AI Agent Triggers",
                  id: "articles/ai-triggers",
                },
                {
                  type: "doc",
                  label: "Evals",
                  id: "articles/ai-agent-evals",
                },
                {
                  type: "category",
                  label: "Example Agents",
                  items: [
                    {
                      type: "doc",
                      label: "Overview",
                      id: "articles/ai-agent-examples-overview",
                    },
                    {
                      type: "doc",
                      label: "Remediation",
                      id: "articles/remediation-agent",
                    },
                    {
                      type: "doc",
                      label: "Flakiness Analysis",
                      id: "articles/flakiness-analysis-agent",
                    },
                    {
                      type: "doc",
                      label: "Dependency Impact",
                      id: "articles/dependency-impact-agent",
                    },
                    {
                      type: "doc",
                      label: "Infrastructure Triage",
                      id: "articles/infrastructure-triage-agent",
                    },
                    {
                      type: "doc",
                      label: "Incident Correlator",
                      id: "articles/incident-correlator-agent",
                    },
                    {
                      type: "doc",
                      label: "Execution Cost Analyzer",
                      id: "articles/execution-cost-agent",
                    },
                    {
                      type: "doc",
                      label: "Onboarding Guide",
                      id: "articles/onboarding-guide-agent",
                    },
                    {
                      type: "doc",
                      label: "Security & Compliance",
                      id: "articles/security-compliance-agent",
                    },
                    {
                      type: "doc",
                      label: "More Ideas",
                      id: "articles/ai-agent-ideas",
                    },
                  ],
                },
              ],
            },
            {
              type: "category",
              label: "Testkube MCP Server",
              items: [
                {
                  type: "doc",
                  label: "Overview",
                  id: "articles/mcp-overview",
                },
                {
                  type: "doc",
                  label: "Available Tools",
                  id: "articles/mcp-tools",
                },
                {
                  type: "doc",
                  label: "Hosted Endpoint",
                  id: "articles/mcp-hosted",
                },
                {
                  type: "doc",
                  label: "CLI Setup",
                  id: "articles/mcp-cli",
                },
                {
                  type: "doc",
                  label: "Docker Setup",
                  id: "articles/mcp-docker",
                },
                {
                  type: "doc",
                  label: "Configuration Examples",
                  id: "articles/mcp-configuration",
                },
                {
                  type: "doc",
                  label: "Security & Compliance",
                  id: "articles/mcp-security",
                },
              ],
            },
            {
              type: "category",
              label: "Testkube A2A Server",
              items: [
                {
                  type: "doc",
                  label: "Overview",
                  id: "articles/a2a-overview",
                },
                {
                  type: "doc",
                  label: "Enabling A2A",
                  id: "articles/a2a-enabling",
                },
                {
                  type: "doc",
                  label: "Authentication & Access",
                  id: "articles/a2a-authentication",
                },
                {
                  type: "doc",
                  label: "Turns & Tasks",
                  id: "articles/a2a-turns",
                },
                {
                  type: "doc",
                  label: "Test Creation over A2A",
                  id: "articles/a2a-test-creation",
                },
                {
                  type: "doc",
                  label: "Troubleshooting",
                  id: "articles/a2a-troubleshooting",
                },
              ],
            },
            {
              type: "doc",
              label: "Testkube Skills",
              id: "articles/testkube-skills",
            },
            {
              type: "category",
              label: "Reference",
              items: [
                {
                  type: "doc",
                  label: "Configuration",
                  id: "articles/ai-configuration",
                },
                {
                  type: "doc",
                  label: "Alternative Model Providers",
                  id: "articles/ai-model-proxies",
                },
                {
                  type: "doc",
                  label: "Architecture",
                  id: "articles/ai-architecture",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Best Practices",
          items: [
            {
              type: "doc",
              label: "GitOps with Testkube",
              id: "articles/gitops-overview",
            },
            {
              type: "doc",
              label: "Syncing Several Namespaces",
              id: "articles/gitops-multiple-namespaces",
            },
            {
              type: "doc",
              label: "Control Plane Resources as Code",
              id: "articles/control-plane-resources",
            },
            {
              type: "doc",
              label: "Ephemeral Environments",
              id: "articles/ephemeral-environments",
            },
            {
              type: "doc",
              label: "Environments and Access Control",
              id: "articles/environments-best-practices",
            },
            {
              type: "doc",
              label: "Local Development Loop",
              id: "articles/local-dev-loop",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Examples & Guides",
      link: {
        type: "doc",
        id: "articles/examples/overview",
      },
      items: [
        {
          type: "category",
          label: "Load & Performance Testing",
          items: [
            {
              type: "category",
              label: "K6",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/k6-basic",
                },
                {
                  type: "doc",
                  label: "Distributed",
                  id: "articles/examples/k6-distributed",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "link",
                  label: "Testkube K6 Introduction",
                  href: "https://testkube.io/blog/load-testing-in-kubernetes-with-k6-and-testkube",
                },
                {
                  type: "link",
                  label: "Testkube vs K6-operator",
                  href: "https://testkube.io/learn/comparing-the-k6-operator-vs-testkube-for-load-testing",
                },
                {
                  type: "link",
                  label: "Generating Massive Load",
                  href: "https://testkube.io/learn/a-guide-to-scalable-and-heavy-load-testing-with-k6-and-testkube",
                },
              ],
            },
            {
              type: "category",
              label: "JMeter",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/jmeter-basic",
                },
                {
                  type: "doc",
                  label: "Distributed",
                  id: "articles/examples/jmeter-distributed",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "doc",
                  label: "Plugins",
                  id: "articles/examples/jmeter-plugins",
                },
              ],
            },
            {
              type: "doc",
              label: "Gatling",
              id: "articles/examples/gatling-basic",
            },
            {
              type: "category",
              label: "Locust",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/locust-basic",
                },
                {
                  type: "doc",
                  label: "Distributed",
                  id: "articles/examples/locust-distributed",
                  className: "sidebar-commercial-category",
                },
              ],
            },
            {
              type: "doc",
              label: "Artillery",
              id: "articles/examples/artillery-basic",
            },
          ],
        },
        {
          type: "category",
          label: "End-to-End & Browser Testing",
          items: [
            {
              type: "category",
              label: "Cypress",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/cypress-basic",
                },
                {
                  type: "doc",
                  label: "Sharded",
                  id: "articles/examples/cypress-sharded",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "link",
                  label: "Scaling Cypress Tests",
                  href: "https://testkube.io/learn/scaling-cypress-tests-parallelise-your-end-to-end-tests-with-testkube",
                  className: "sidebar-commercial-category",
                },
              ],
            },
            {
              type: "category",
              label: "Playwright",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/playwright-basic",
                },
                {
                  type: "doc",
                  label: "Sharded",
                  id: "articles/examples/playwright-sharded",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "doc",
                  label: "Rerun Failed Tests",
                  id: "articles/examples/playwright-rerun",
                },
              ],
            },
            {
              type: "category",
              label: "Selenium",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/selenium-basic",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "doc",
                  label: "Advanced",
                  id: "articles/examples/selenium-advanced",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "link",
                  label: "Functional Testing with Selenium",
                  href: "https://testkube.io/learn/functional-testing-with-selenium-in-testkube",
                },
                {
                  type: "link",
                  label: "Selenium Grid with Testkube",
                  href: "https://testkube.io/learn/faster-smarter-selenium-testing-with-testkube-on-kubernetes",
                  className: "sidebar-commercial-category",
                },
              ],
            },
            {
              type: "category",
              label: "Robot Framework",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/robot-framework-basic",
                },
                {
                  type: "doc",
                  label: "Parallelized",
                  id: "articles/examples/robot-framework-parallel",
                  className: "sidebar-commercial-category",
                },
                {
                  type: "link",
                  label: "Automated Acceptance Testing",
                  href: "https://testkube.io/learn/automated-acceptance-testing-with-robot-framework-and-testkube",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "API Testing",
          items: [
            {
              type: "category",
              label: "Postman",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/postman-basic",
                },
                {
                  type: "link",
                  label: "API Test Automation with Postman",
                  href: "https://testkube.io/blog/api-testing-in-kubernetes-with-postman",
                },
              ],
            },
            {
              type: "doc",
              label: "SoapUI",
              id: "articles/examples/soapui-basic",
            },
            {
              type: "doc",
              label: "REST Assured",
              id: "articles/examples/rest-assured-basic",
            },
            { type: "doc", label: "cURL", id: "articles/examples/curl-basic" },
          ],
        },
        {
          type: "category",
          label: "Unit & Integration Testing",
          items: [
            {
              type: "category",
              label: "Pytest",
              items: [
                {
                  type: "doc",
                  label: "Basic",
                  id: "articles/examples/pytest-basic",
                },
                {
                  type: "link",
                  label: "Pytest and Testkube",
                  href: "https://testkube.io/learn/testing-kubernetes-applications-with-pytest-and-testkube-a-complete-guide",
                },
              ],
            },
            {
              type: "doc",
              label: "Maven",
              id: "articles/examples/maven-basic",
            },
            {
              type: "doc",
              label: "Gradle",
              id: "articles/examples/gradle-basic",
            },
            {
              type: "doc",
              label: "NUnit",
              id: "articles/examples/nunit-basic",
            },
            {
              type: "doc",
              label: "TestContainers",
              id: "articles/examples/test-containers-basic",
              className: "sidebar-commercial-category",
            },
            {
              type: "link",
              label: "Cucumber",
              href: "https://testkube.io/learn/simplify-bdd-testing-for-distributed-java-applications-with-testkube",
            },
          ],
        },
        {
          type: "category",
          label: "AI Testing",
          items: [
            {
              type: "doc",
              label: "AI Testing Metrics",
              id: "articles/examples/ai-metrics",
            },
            {
              type: "doc",
              label: "Promptfoo",
              id: "articles/examples/promptfoo-basic",
            },
            {
              type: "doc",
              label: "DeepEval",
              id: "articles/examples/deepeval-basic",
            },
            {
              type: "doc",
              label: "Inspect AI",
              id: "articles/examples/inspect-ai-basic",
            },
            {
              type: "doc",
              label: "Ragas",
              id: "articles/examples/ragas-basic",
            },
            {
              type: "doc",
              label: "LM Evaluation Harness",
              id: "articles/examples/lm-eval-basic",
            },
            {
              type: "doc",
              label: "Harbor",
              id: "articles/examples/harbor-basic",
            },
            {
              type: "doc",
              label: "kagent Agents",
              id: "articles/examples/kagent-promptfoo",
            },
          ],
        },
        {
          type: "category",
          label: "Infrastructure Testing",
          items: [
            {
              type: "doc",
              label: "Testkube Marketplace",
              id: "articles/examples/marketplace",
            },
            {
              type: "doc",
              label: "Chainsaw",
              id: "articles/examples/chainsaw-basic",
            },
            {
              type: "doc",
              label: "Validating Kubernetes Clusters",
              id: "articles/examples/kubectl-basic",
            },
            {
              type: "doc",
              label: "kube-burner",
              id: "articles/examples/kube-burner-basic",
            },
            {
              type: "link",
              label: "Testing Hardware Components",
              href: "https://testkube.io/blog/implementing-kubernetes-native-hardware-testing-with-testkube",
            },
          ],
        },
        {
          type: "category",
          label: "Environment Provisioning",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/examples/environment-provisioning",
            },
            {
              type: "doc",
              label: "Helm",
              id: "articles/examples/environment-provisioning-helm",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "ArgoCD",
              id: "articles/examples/environment-provisioning-argocd",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "vCluster",
              id: "articles/examples/environment-provisioning-vcluster",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Mocked Services (Prism)",
              id: "articles/examples/environment-provisioning-mocks",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "Mocked Services (Microcks)",
              id: "articles/examples/environment-provisioning-microcks",
              className: "sidebar-commercial-category",
            },
            {
              type: "doc",
              label: "AI Agents",
              id: "articles/examples/environment-provisioning-agent",
            },
          ],
        },
        {
          type: "category",
          label: "Tutorials",
          items: [
            {
              type: "doc",
              label: "Testing a Sample Application",
              id: "articles/tutorial/example",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Integrations",
      link: {
        type: "doc",
        id: "articles/integrations",
      },
      items: [
        {
          type: "category",
          label: "Version Control",
          items: [
            { type: "doc", label: "GitHub", id: "articles/git-integration" },
            {
              type: "doc",
              label: "GitLab",
              id: "articles/gitlab-integration",
            },
          ],
        },
        {
          type: "category",
          label: "CI/CD Pipelines",
          items: [
            {
              type: "doc",
              label: "GitHub Actions",
              id: "articles/github-actions",
            },
            { type: "doc", label: "GitLab", id: "articles/gitlab" },
            {
              type: "doc",
              label: "Jenkins Pipelines",
              id: "articles/jenkins",
            },
            {
              type: "doc",
              label: "Jenkins UI",
              id: "articles/jenkins-ui",
            },
            { type: "doc", label: "Azure DevOps", id: "articles/azure" },
            {
              type: "link",
              label: "BitBucket",
              href: "https://testkube.io/learn/unleashing-the-power-of-ci-cd-testing-with-bitbucket-and-testkube",
              description: "Integrate Testkube with Bitbucket Pipelines",
            },
            { type: "doc", label: "CircleCI", id: "articles/circleci" },
            { type: "doc", label: "Tekton", id: "articles/tekton" },
          ],
        },
        {
          type: "category",
          label: "GitOps",
          items: [
            { type: "doc", label: "ArgoCD", id: "articles/argocd-integration" },
            { type: "doc", label: "Flux", id: "articles/flux-integration" },
          ],
        },
        {
          type: "category",
          label: "Progressive Delivery",
          items: [
            {
              type: "doc",
              label: "Argo Rollouts",
              id: "articles/argorollouts-integration",
            },
            { type: "doc", label: "Kargo", id: "articles/kargo-integration" },
            {
              type: "link",
              label: "Keptn",
              href: "https://testkube.io/learn/leveraging-testkube-as-a-quality-gate-in-multi-stage-deployments-with-keptn",
              description:
                "Leveraging Testkube as a Quality Gate in Multi-Stage Deployments with Keptn",
            },
          ],
        },
        {
          type: "category",
          label: "Event-Driven Automation",
          items: [
            {
              type: "doc",
              label: "Argo Events",
              id: "articles/argoevents-integration",
            },
            {
              type: "doc",
              label: "Argo Workflows",
              id: "articles/argoworkflows-integration",
            },
            { type: "doc", label: "CDEvents", id: "articles/cd-events" },
            {
              type: "doc",
              label: "Kubernetes Events",
              id: "articles/k8s-events",
            },
            { type: "doc", label: "Webhooks", id: "articles/webhooks" },
          ],
        },
        {
          type: "category",
          label: "Collaboration & Alerting",
          items: [
            { type: "doc", label: "Slack", id: "articles/slack-integration" },
            {
              type: "doc",
              label: "Microsoft Teams",
              id: "articles/teams-integration",
            },
            {
              type: "doc",
              label: "Atlassian Jira",
              id: "articles/jira-integration",
            },
            {
              type: "link",
              label: "PagerDuty",
              href: "https://testkube.io/learn/critical-test-based-alerting-with-pagerduty-and-testkube",
              description:
                "Critical Test Based Alerting with PagerDuty and Testkube",
            },
            {
              type: "link",
              label: "Zapier",
              href: "https://testkube.io/learn/integrating-testkube-and-zapier-for-instant-email-alerts",
              description:
                "Integrating Testkube and Zapier for Instant Email Alerts",
            },
            {
              type: "doc",
              label: "Backstage",
              id: "articles/backstage-integration",
            },
          ],
        },
        {
          type: "category",
          label: "Observability & Reporting",
          items: [
            { type: "doc", label: "Runner Metrics", id: "articles/metrics" },
            {
              type: "doc",
              label: "Control Plane Metrics",
              id: "articles/control-plane-metrics",
            },
            { type: "doc", label: "Grafana", id: "articles/grafana" },
            { type: "doc", label: "Datadog", id: "articles/datadog-junit" },
            {
              type: "doc",
              label: "Allure Reports",
              id: "articles/allure-reports",
            },
          ],
        },
        {
          type: "category",
          label: "Identity Mgmt",
          items: [{ type: "doc", label: "SCIM", id: "articles/scim" }],
        },
      ],
    },
    {
      type: "category",
      label: "Reference",
      link: {
        type: "doc",
        id: "articles/reference",
      },
      items: [
        {
          type: "doc",
          label: "Commercial Licensing",
          id: "articles/licensing",
        },
        {
          type: "doc",
          label: "Architecture",
          id: "articles/architecture",
        },
        {
          type: "doc",
          label: "Resource Management",
          id: "articles/testkube-resource-management",
        },
        {
          type: "doc",
          label: "Helm Components",
          id: "articles/helm-components",
        },
        {
          type: "doc",
          label: "Telemetry",
          id: "articles/telemetry",
        },
        {
          type: "category",
          label: "Testkube CRDs",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "articles/crds",
            },
            {
              type: "doc",
              label: "testworkflows.testkube.io/v1",
              id: "articles/crds/testworkflows.testkube.io-v1",
            },
            {
              type: "doc",
              label: "tests.testkube.io/v1",
              id: "articles/crds/tests.testkube.io-v1",
            },
            {
              type: "doc",
              label: "executor.testkube.io/v1",
              id: "articles/crds/executor.testkube.io-v1",
            },
          ],
        },
        {
          type: "category",
          label: "OpenAPI Definitions",
          items: [
            {
              type: "doc",
              label: "Overview",
              id: "openapi/overview",
            },
            {
              type: "category",
              label: "Runner API",
              items: agentRedocSidebar,
            },
            {
              type: "category",
              label: "Control Plane API",
              items: cloudRedocSidebar,
            },
          ],
        },
        {
          type: "category",
          label: "Testkube CLI",
          items: [
            {
              type: "doc",
              label: "Configuration",
              id: "articles/cli-config-reference",
            },
            {
              type: "category",
              label: "CLI Commands",
              items: [
                {
                  type: "autogenerated",
                  dirName: "cli",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Open Source",
          items: [
            {
              type: "doc",
              label: "Contributing",
              id: "articles/contributing",
            },
            {
              type: "doc",
              label: "Open Source Licensing FAQ",
              id: "articles/testkube-licensing-FAQ",
            },
          ],
        },
        {
          type: "doc",
          label: "Trial Limits",
          id: "articles/trial-limits",
        },
        {
          type: "doc",
          label: "Legacy Deprecations",
          id: "articles/legacy-deprecation",
        },
      ],
    },
    {
      type: "doc",
      label: "Changelog",
      id: "changelog",
    },
    {
      type: "html",
      value: "<hr class='sidebar-hr'/>",
    },
    {
      type: "html",
      value:
        "<div class='sidebar-legend'><span class='sidebar-legend-icon'></span><span>= Commercial Only</span></div>",
    },
  ],
};

module.exports = sidebars;
