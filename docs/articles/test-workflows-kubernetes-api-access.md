---
description: Kubernetes API access from Test Workflow steps and the pod security gate. Steps get no service account token by default; opt in per workflow, and see which pod settings the runner refuses unless you allow them.
---

# Kubernetes API Access and Pod Security

This page covers two behaviors of the runner: Test Workflow steps no longer get a Kubernetes service account token, and the runner refuses privileged pod settings unless you allow them. Use the [upgrade checklist](#upgrade-checklist) to see what to change for your existing workflows.

## Kubernetes API access from workflow steps {#kubernetes-api-access-from-workflow-steps}

From this release, workflow pods set `automountServiceAccountToken: false`. Only the internal Testkube containers that start parallel workers and services, and stop the services, get a token. They never run user commands. User steps get no token, so `kubectl` and Kubernetes clients in steps have no access by default.

### Give a workflow access to the Kubernetes API

Access is opt-in per workflow:

1. Create a service account with only the rights the tests need.
2. Allow it on the runner.
3. Select it in the workflow and mount its token.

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

Select it in the workflow and mount a projected token:

```yaml
spec:
  pod:
    serviceAccountName: kube-tests
    volumes:
      - name: kube-api
        projected:
          sources:
            - serviceAccountToken: { path: token, expirationSeconds: 3600 }
            - configMap:
                name: kube-root-ca.crt
                items: [{ key: ca.crt, path: ca.crt }]
            - downwardAPI:
                items:
                  - path: namespace
                    fieldRef: { fieldPath: metadata.namespace }
  container:
    volumeMounts:
      - name: kube-api
        mountPath: /var/run/secrets/kubernetes.io/serviceaccount
  steps:
    - shell: kubectl get pods
```

:::note
A token of the default execution service account is refused, because that account starts the parallel workers and services of every workflow.
:::

If the service account you chose also runs [parallel steps](/articles/test-workflows-parallel) or [services](/articles/test-workflows-services), give it the rights of the execution role: `create`, `get` and `delete` on jobs, pods, `pods/log`, events, configmaps, persistentvolumeclaims and secrets.

### Legacy opt-out

Setting `allowStepServiceAccountToken: true` on the runner mounts the token in every container again. This is not recommended.

## Pod security gate {#pod-security-gate}

The runner refuses the following pod settings unless you allow them:

| Setting                                                                   | How to allow                                                                 |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `pod.serviceAccountName` other than the default execution service account | Add the account to the allowed list described above (`*` allows any account) |
| `securityContext.privileged: true`                                        | `allowPrivilegedContainers: true`                                            |
| Added Linux capabilities outside the Pod Security Standards baseline set  | `allowPrivilegedContainers: true`                                            |
| `procMount: Unmasked`                                                     | `allowPrivilegedContainers: true`                                            |
| `hostPath` volumes                                                        | `allowHostPathVolumes: true`                                                 |

The existing `allowLowSecurityFields: true` setting allows the host namespaces and now also privileged containers and `hostPath` volumes.

The checks also apply to the pods of parallel steps and services.

### Admission policy

The charts also install a ValidatingAdmissionPolicy (Kubernetes 1.30+) that enforces the same rules on Jobs created by the execution service account. It is controlled by `executionAdmissionPolicy.enabled`, which defaults to `true`. Set it to `false` when the installer cannot create cluster-scoped resources.

### Values reference

| Runner chart (top level)                                     | Testkube chart (`testkube-api.` prefix)        | Environment variable                                                |
| ------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------- |
| `allowPrivilegedContainers`                                  | `allowPrivilegedContainers`                    | `ALLOW_PRIVILEGED_CONTAINERS`                                       |
| `allowHostPathVolumes`                                       | `allowHostPathVolumes`                         | `ALLOW_HOST_PATH_VOLUMES`                                           |
| `allowStepServiceAccountToken`                               | `allowStepServiceAccountToken`                 | `ALLOW_STEP_SERVICE_ACCOUNT_TOKEN`                                  |
| `execution.default.allowedServiceAccounts`                   | `jobAllowedServiceAccounts`                    | `JOB_ALLOWED_SERVICE_ACCOUNTS` (comma-separated)                    |
| `execution.additionalNamespaces.<ns>.allowedServiceAccounts` | `executionNamespaces[].allowedServiceAccounts` | `TESTKUBE_EXECUTION_ALLOWED_SERVICE_ACCOUNTS` (`ns=sa1\|sa2,ns2=*`) |
| `executionAdmissionPolicy.enabled`                           | `executionAdmissionPolicy.enabled`             |                                                                     |

## Upgrade checklist {#upgrade-checklist}

| You use                                                 | Set                                                                                                                                                                              |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A step that runs `kubectl` or a Kubernetes client       | The [opt-in above](#give-a-workflow-access-to-the-kubernetes-api), or `allowStepServiceAccountToken: true`                                                                       |
| `pod.serviceAccountName` (IRSA, Workload Identity, ...) | Add the account to the allowed list (`*` allows any)                                                                                                                             |
| The `serviceaccount--fullaccess` template               | It is now off by default (`createServiceAccountTemplates: false`). When enabled, it mounts the agent token in user steps and needs the agent service account in the allowed list |
| Docker in Docker (`privileged: true`) services          | `allowPrivilegedContainers: true`                                                                                                                                                |
| `hostPath` volumes                                      | `allowHostPathVolumes: true`                                                                                                                                                     |

Also note:

- After you upgrade the runner chart, the execution service account is bound to the narrowed `exec-role-<release>`: it can no longer create pods, or list, watch or update secrets. The agent gets a new `exec-agent-role-<release>`.
- Workflow-level `env` that sets `KUBERNETES_*`, `TK_*`, `TESTKUBE_*`, proxy variables, `PATH`, `LD_*` or `SSL_CERT_*`, and workflow `envFrom`, no longer reach the internal parallel and services containers. Set proxies for the runner in the runner configuration instead.
