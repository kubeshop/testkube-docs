# Development

## Running with CRDs on a Kubernetes Cluster

To install [Testkube CRDs](crds) into your local cluster, install the Testkube Helm chart or apply the CRD manifests
from the [Testkube repository](https://github.com/kubeshop/testkube) directly:

```sh
kubectl apply -f https://raw.githubusercontent.com/kubeshop/testkube/main/config/crd/bases/
```

## Running on a Local Machine

The next critical components are the [Testkube API](https://github.com/kubeshop/testkube) and an executor. You can use your own tests' executor or an existing one from Testkube.

Checkout the Testkube project and start the API server with its dependencies (PostgreSQL, NATS and MinIO) in a local cluster, as the repository's [DEVELOPMENT.md](https://github.com/kubeshop/testkube/blob/main/DEVELOPMENT.md) describes:

```sh
./scripts/tilt-cluster.sh
tilt up
```

Next, run the [Testkube Postman executor](https://github.com/kubeshop/testkube-executor-postman):

```sh
make run-executor
```

### Making Calls to a Local API Server Instance

If you want to debug an API server locally, you can run a local kube-proxy which makes all calls to kube proxy URIs directly to API server instances.

```sh
make run-proxy
```

And when calling any of `testkube` subcommands, pass the direct client flag (`-cdirect`)

### Installing Local Executors

Install development executors by running them from the [Testkube project](https://github.com/kubeshop/testkube):

```sh
make dev-install-local-executors
```

This will register Custom Resources for the following test types:

- local-postman/collection
- local-cypress/project
- local-curl/test

Create a `Test` Custom Resource with one of the types above to be executed on the given executor:

```sh
testkube create test --file my_collection_file.json --name my-test-name --type local-postman/collection
```

To summarize: `type` is the single relation between `Test` and `Executor`.

## Intercepting an API Server on a Cluster

For debugging on Kubernetes, intercept the whole API Server (or Postman executor) service
by using [Telepresence](https://telepresence.io).

Simply intercept the API server with the local instance.

To create/run tests pointed to in-cluster executors, start the API Server with telepresence mode:

```sh
make run-api-telepresence
```
