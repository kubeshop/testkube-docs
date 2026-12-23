---
description: What a Test Workflow step can do with the Kubernetes API, how to give a workflow its own service account, and how to restrict workflow pods with Pod Security Standards and admission policies.
---

# Kubernetes API Access and Pod Security

Workflow pods get a Kubernetes API token only when they need one, and the service account that runs your Test Workflows can no longer create pods or use Secrets. Testkube does not restrict what else a workflow asks for in its pod, so use the tools of your cluster to [restrict workflow pods](#restrict-workflow-pods). Use the [upgrade checklist](#upgrade-checklist) to see what to change for your existing workflows.

## Kubernetes API access from workflow steps {#kubernetes-api-access-from-workflow-steps}

A workflow pod gets the token of its service account only in these cases:

- The workflow has [parallel steps](/articles/test-workflows-parallel) or [services](/articles/test-workflows-services), also when a template adds them. Testkube needs the token to start their pods.
- The workflow names [its own service account](#give-a-workflow-its-own-service-account).
- The runner gives the token to every workflow pod with `allowStepServiceAccountToken: true`.

It is one decision for the whole pod. The pods of parallel steps and services follow the same rules for their own steps, so a plain worker gets no token.

By default the token belongs to the execution service account, which has only the rights that parallel steps and services need: it manages Jobs, configmaps and persistentvolumeclaims, reads and deletes pods, and reads pod logs and events. It cannot create pods, run `kubectl exec` or read Secrets.

:::warning
In a pod with the token, every step can use it within the rights of the service account. Run workflows that you do not trust in a separate namespace. The charts keep the credentials of Testkube in Secrets; when you add your own through `extraEnvVars`, use a `secretKeyRef` instead of a plain value.
:::

### Give a workflow its own service account

When a step calls the Kubernetes API, for example with `kubectl`, create a service account with only the rights the tests need, and select it in the workflow:

```yaml
spec:
  pod:
    serviceAccountName: kube-tests
  steps:
    - shell: kubectl get pods
```

If the workflow also has [parallel steps](/articles/test-workflows-parallel) or [services](/articles/test-workflows-services), the service account needs the rights of the execution role as well: `exec-role-<release>` in the runner chart, `tests-job-role-<release>` in the Testkube chart.

## Restrict workflow pods {#restrict-workflow-pods}

Anyone who can edit a workflow decides what its pod looks like: its service account, its volumes and its security context. Without the restrictions below, a workflow can name any service account of its namespace, including the one of the runner, and mount any Secret there.

### Run workflows in their own namespace {#run-workflows-in-their-own-namespace}

A pod can use only the service accounts and Secrets of its own namespace. When workflows run in a namespace without the runner, they cannot use the service account or the credentials of the runner. In the runner chart:

```yaml
execution:
  default:
    namespace: testkube-workflows
```

Create the namespace first, together with the Secrets that your workflows use. A workflow can select only this namespace and those in `execution.additionalNamespaces`, so leave the namespace of the runner out of that list.

### Apply a Pod Security Standard {#apply-a-pod-security-standard}

The `baseline` [Pod Security Standard](https://kubernetes.io/docs/concepts/security/pod-security-standards/) refuses privileged containers, `hostPath` volumes, host namespaces, and capabilities outside its default set. Check which running pods it would refuse, then turn it on:

```bash
kubectl label --dry-run=server --overwrite namespace testkube-workflows pod-security.kubernetes.io/enforce=baseline
kubectl label --overwrite namespace testkube-workflows pod-security.kubernetes.io/enforce=baseline
```

The label applies to every pod of the namespace, including the pods of parallel steps and services. Run workflows that need more, such as Docker in Docker, in another namespace. For the stricter `restricted` standard, see [Pod Security Standards](/articles/pod-security-standards).

### Limit the service accounts with an admission policy {#limit-the-service-accounts}

A Pod Security Standard does not check service accounts. If workflows share a namespace with the runner or with other service accounts, limit them with an admission policy. This [ValidatingAdmissionPolicy](https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/) is built into Kubernetes 1.30 and later. It covers the Jobs that the runner creates for workflows, and those that workflow pods create for parallel steps and services:

```yaml
apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingAdmissionPolicy
metadata:
  name: testkube-workflow-service-accounts
spec:
  failurePolicy: Fail
  matchConstraints:
    resourceRules:
      - apiGroups: ["batch"]
        apiVersions: ["v1"]
        operations: ["CREATE"]
        resources: ["jobs"]
  matchConditions:
    # The service accounts of the runner and of the workflows
    - name: created-by-testkube
      expression: >-
        request.userInfo.username in [
          "system:serviceaccount:testkube:agent-sa-testkube",
          "system:serviceaccount:testkube:exec-sa-testkube",
          "system:serviceaccount:testkube:kube-tests"
        ]
  validations:
    # The service accounts that a workflow may use
    - expression: >-
        (has(object.spec.template.spec.serviceAccountName) ? object.spec.template.spec.serviceAccountName : "default")
        in ["exec-sa-testkube", "kube-tests"]
      message: This service account is not allowed for Test Workflows.
---
apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingAdmissionPolicyBinding
metadata:
  name: testkube-workflow-service-accounts
spec:
  policyName: testkube-workflow-service-accounts
  validationActions: ["Deny"]
```

Replace the names with those of your installation. The example uses a runner release `testkube` in the namespace `testkube`, and the service account `kube-tests` for the workflows that need it. When you allow another service account, add it to both lists.

You can write the same rule for a policy engine, such as [OPA Gatekeeper](https://open-policy-agent.github.io/gatekeeper/website/docs/) or [Kyverno](https://kyverno.io/docs/), and add rules for the Secrets or images that workflows may use. Both also have ready-made policies for the Pod Security Standards. See [Enforce Policies to Standardize Test Workflows](/articles/enforcing-workflow-policies) for policies on the workflows themselves.

## Upgrade checklist {#upgrade-checklist}

| You use                                                                                                                     | Do                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A step that calls the Kubernetes API (`kubectl`, `helm`, a client library) with the default service account                 | Give the workflow [its own service account](#give-a-workflow-its-own-service-account), or set `allowStepServiceAccountToken: true` for every workflow of the runner |
| Testkube images older than the chart, or workflows with services that run during the upgrade                                | Set `legacyJobSecretsAccess: true`, and back to `false` afterwards                                                                                                  |
| Your own agent service account (`pod.serviceAccount.autoCreate: false`) in the runner chart, bound to `exec-role-<release>` | Bind it to `exec-agent-role-<release>`                                                                                                                              |
| A pull secret whose name comes from an expression, in parallel steps or services                                            | List the possible names in `spec.pod.imagePullSecrets` of the workflow                                                                                              |

In the Testkube chart, set these values under `testkube-api`.

Also note:

- `legacyJobSecretsAccess: true` lets the execution service account read a Secret by name and delete Secrets again. Without it, images older than the chart fail every workflow with services.
- The charts write credentials given as plain values, such as `runner.secret` or `cloud.key`, to a Secret named `<fullname>-agent-credentials`. The agent and MinIO restart once when they use such values, and again when a value changes. If a tool fills in placeholders after Helm renders the chart, a changed credential does not restart them, so restart them yourself.
- Credentials given as plain values are now taken literally. Remove embedded quotes and backslash escapes that older charts needed, for example `'"12345678"'` for a numeric MinIO password. `$$` still becomes `$`.
- An admission webhook that expects the default token mount in every pod may refuse a workflow pod without a token. Set `allowStepServiceAccountToken: true` on that runner.
- Rerunning `testkube init demo` needs a CLI from the same release as the chart or later.
- The agent gets a new role, `exec-agent-role-<release>`, in the runner chart. `exec-role-<release>` is now the narrowed role of the workflow pods.
- Testkube reads the image pull secrets of parallel steps and services from files. It finds the ones named in an `imagePullSecrets` of the workflow (its pod, or the pod of a parallel step or service).
