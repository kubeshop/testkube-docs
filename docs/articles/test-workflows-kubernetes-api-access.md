---
description: What a Test Workflow step can do with the Kubernetes API, how to give a workflow its own service account, and which pod settings the runner refuses unless you allow them.
---

# Kubernetes API Access and Pod Security

The service account that runs your Test Workflows can no longer create pods or use Secrets, and the runner refuses privileged pod settings unless you allow them. Use the [upgrade checklist](#upgrade-checklist) to see what to change for your existing workflows.

## Kubernetes API access from workflow steps {#kubernetes-api-access-from-workflow-steps}

Every container of a workflow pod gets the token of its service account. By default that is the execution service account, which has only the rights that parallel steps and services need: it manages Jobs, configmaps and persistentvolumeclaims, reads and deletes pods, and reads pod logs and events. It cannot create pods, run `kubectl exec` or read Secrets.

:::warning
A step can use this token. It can create a Job, and that Job can mount a Secret of the same namespace. Run workflows that you do not trust in a separate namespace, without Secrets they must not see.
:::

### Give a workflow its own service account

When a workflow needs other rights, such as creating pods:

1. Create a service account with only the rights the tests need.
2. Allow it on the runner.
3. Select it in the workflow.

Allow the service account on the runner:

```yaml
# testkube-runner chart
execution:
  default:
    allowedServiceAccounts: ["kube-tests"]
```

```yaml
# testkube chart (agent)
testkube-api:
  jobAllowedServiceAccounts: ["kube-tests"]
```

Select it in the workflow:

```yaml
spec:
  pod:
    serviceAccountName: kube-tests
  steps:
    - shell: kubectl get pods
```

If the workflow also has [parallel steps](/articles/test-workflows-parallel) or [services](/articles/test-workflows-services), the service account needs the rights of the execution role as well: `exec-role-<release>` in the runner chart, `tests-job-role-<release>` in the Testkube chart.

## Pod security gate {#pod-security-gate}

The runner refuses the following pod settings unless you allow them:

| Setting                                                                                                      | How to allow                                                                                                              |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `pod.serviceAccountName` other than the default execution service account                                    | Add the account to the allowed list described above (`*` allows any account except the agent's own, which needs its name) |
| `securityContext.privileged: true`                                                                           | `allowPrivilegedContainers: true`                                                                                         |
| Added Linux capabilities outside the Pod Security Standards baseline set                                     | `allowPrivilegedContainers: true`                                                                                         |
| `procMount: Unmasked`                                                                                        | `allowPrivilegedContainers: true`                                                                                         |
| SELinux types or users outside the baseline set, `Unconfined` seccomp or AppArmor profiles, unsafe `sysctls` | `allowPrivilegedContainers: true`                                                                                         |
| `hostPath` volumes                                                                                           | `allowHostPathVolumes: true`                                                                                              |

The existing `allowLowSecurityFields: true` setting allows the host namespaces and now also privileged containers and `hostPath` volumes.

The checks also apply to the pods of parallel steps and services.

### Admission policy

The charts also install a ValidatingAdmissionPolicy (Kubernetes 1.30+) that enforces the same rules on the Jobs that the execution service accounts create, and on those of the allowed service accounts you name. It also refuses Jobs that use the Secrets with the credentials of the Testkube release itself. It is controlled by `executionAdmissionPolicy.enabled`, which defaults to `true`. Set it to `false` when the installer cannot create cluster-scoped resources.

:::warning
On clusters older than Kubernetes 1.30, or when the chart is rendered without the cluster's API versions (`helm template` without `--api-versions admissionregistration.k8s.io/v1/ValidatingAdmissionPolicy`), the policy is not installed. Then only the runner checks those Jobs. `helm install` and the agent log print a warning in that case.
:::

### Values reference

| Runner chart (top level)                                     | Testkube chart (`testkube-api.` prefix)        | Environment variable                                                |
| ------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------- |
| `allowPrivilegedContainers`                                  | `allowPrivilegedContainers`                    | `ALLOW_PRIVILEGED_CONTAINERS`                                       |
| `allowHostPathVolumes`                                       | `allowHostPathVolumes`                         | `ALLOW_HOST_PATH_VOLUMES`                                           |
| `execution.default.allowedServiceAccounts`                   | `jobAllowedServiceAccounts`                    | `JOB_ALLOWED_SERVICE_ACCOUNTS` (comma-separated)                    |
| `execution.additionalNamespaces.<ns>.allowedServiceAccounts` | `executionNamespaces[].allowedServiceAccounts` | `TESTKUBE_EXECUTION_ALLOWED_SERVICE_ACCOUNTS` (`ns=sa1\|sa2,ns2=*`) |
| `executionAdmissionPolicy.enabled`                           | `executionAdmissionPolicy.enabled`             |                                                                     |
| `legacyJobSecretsAccess` (temporary, for upgrades)           | `legacyJobSecretsAccess`                       |                                                                     |

### Limits

- `*` in an allow list covers every service account of the namespace except the agent's own. When several runners share a namespace, `*` also covers the other runners' agent service accounts, so name the accounts instead.
- When several releases in one namespace allow the same service account, and that account may create Jobs, add the execution service accounts of the other releases to each list too. Otherwise the admission policy of one release refuses the parallel workers and services of the other.
- The admission policy protects only the Secrets that the chart knows, such as the agent credentials. A Job can still mount any other Secret of its namespace.

## Upgrade checklist {#upgrade-checklist}

| You use                                                                                      | Set                                                                                                                       |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| A step that creates pods, runs `kubectl exec` or reads Secrets                               | [Its own service account](#give-a-workflow-its-own-service-account)                                                       |
| `pod.serviceAccountName` (IRSA, Workload Identity, ...)                                      | Add the account to the allowed list. `*` allows any account except the agent's own, which you must list by name           |
| The `serviceaccount--fullaccess` template                                                    | `createServiceAccountTemplates: true` (now off by default), and add the agent service account to the allowed list by name |
| Docker in Docker (`privileged: true`) services                                               | `allowPrivilegedContainers: true`                                                                                         |
| `hostPath` volumes                                                                           | `allowHostPathVolumes: true`                                                                                              |
| Testkube images older than the chart, or workflows with services that run during the upgrade | `legacyJobSecretsAccess: true`, and back to `false` afterwards                                                            |

Also note:

- `legacyJobSecretsAccess: true` lets the execution service account read a Secret by name and delete Secrets again. Without it, images older than the chart fail every workflow with services.
- The agent gets a new role, `exec-agent-role-<release>`, in the runner chart.
- Testkube reads the image pull secrets of parallel steps and services from files. It finds the ones named in an `imagePullSecrets` of the workflow (its pod, or the pod of a parallel step or service). A pull secret whose name comes from an expression is not available for private images there.
