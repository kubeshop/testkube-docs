---
description: Run the Testkube MCP Server locally with `testkube mcp serve`, authenticate by login or API key, and choose between stdio and shttp transports, with environment variable mode and troubleshooting.
---

# Testkube MCP Server with CLI

Run the Testkube MCP Server locally using the Testkube CLI. This approach is ideal for local development and when you need full control over the MCP server process.

:::tip
If you don't want to install the CLI locally, consider using the [Hosted MCP Endpoint](./mcp-hosted) instead.
:::

## Prerequisites

- **Testkube CLI installed** - [Installation Guide](/articles/install/cli)
- **Access to a Testkube Environment** - The MCP Server requires you to have access to a Testkube Environment.
- **An AI tool that supports MCP** - Such as VS Code with GitHub Copilot, Grok Build (formerly Cursor), Claude Desktop or Gemini CLI.

## Step 1: Authenticate

Once the CLI is installed, authenticate with Testkube:

```bash
testkube login
```

This will open a browser window to sign in and authenticate with the Testkube Dashboard,
which ensures that the MCP Server operates within the security context of your Testkube account and Environment.

:::note
If you're using SSO or a self-hosted Testkube instance, you can use the `--email` flag with the login
command - [Read More](/articles/managing-cli-context#sso-authentication), or authenticate with an
API Key as [described below](#api-key-authentication).
:::

## Step 2: Validate the MCP Server

Start the MCP Server to make sure it works, run

```bash
testkube mcp serve --verbose
```

You should see output similar to:

```text
➜  ~ testkube mcp serve --verbose
✔ loading config
Starting MCP server with configuration:
  Organization: Testkube Internal Demo (tkcorg_XXX)
  Environment: Paris (tkcenv_YYY)
  API URL: https://api.testkube.io
  Dashboard URL: https://app.testkube.io

Configure AI tools: https://docs.testkube.io/articles/mcp-configuration
Feedback welcome: https://bit.ly/testkube-slack
```

If you plan to use the MCP Server with an existing AI tool you can terminate the above with Ctrl-C and integrate
it with your tool(s) as described below.

## Step 3: Configure your AI Tools

Testkube MCP works with any tool that supports the Model Context Protocol standard, including:

- **GitHub Copilot** (with Agent mode in VS Code)
- **Grok Build**
- **Claude Desktop**
- **Custom MCP clients**

Have a look at [Configure Your AI Tools](./mcp-configuration) for detailed instructions and examples.

:::tip Best Results
We've found the best results using **Agent mode in VS Code with Claude Sonnet 4**, which provides sophisticated multi-step reasoning for complex testing scenarios.
:::

## Step 4: Start interacting with Testkube

Once you've configured your AI tools, you can start using Testkube MCP in AI Chat windows or other AI assistants.

Here are some example prompts to get you started:

```text
List my test workflows and their recent execution status
```

```text
Help me debug my last failed workflow execution
```

```text
Show me test execution trends for the past week and identify failing patterns
```

```text
Analyze the logs of execution "api-tests-123" and suggest fixes
```

Check out the [Configuration Examples](./mcp-configuration) document for more detailed usage samples and multi-step workflows.

## API-Key Authentication

For scenarios where OAuth authentication is not suitable (such as CI/CD pipelines, automated systems, or when using SSO), you can authenticate using an API key instead.

### Step 1: Obtain an API Key

1. Log in to your Testkube Dashboard
2. Navigate to **Organization Settings** → **API Tokens** - [Read More](/articles/organization-management#api-tokens)
3. Create a new API key with appropriate permissions for your use case
4. Copy the generated API key (you won't be able to see it again)

### Step 2: Configure the API Key

Set the API key in your Testkube configuration:

```bash
testkube set context --api-key <your-api-key> --org-id <organization-id> --env-id <environment-id>
```

Replace:

- `<your-api-key>` with the API key you obtained from the dashboard
- `<organization-id>` with your organization ID
- `<environment-id>` with your environment ID

### Step 3: Verify Configuration

Check that your context is properly configured:

```bash
testkube get context
```

You should see output similar to:

```text
Organization   : Your Organization (tkcorg_xxx)
Environment    : Your Environment (tkcenv_yyy)
API Key        : tk_xxx...xxx
API URI        : https://api.testkube.io
Namespace      : testkube
```

### Step 4: Start the MCP Server

Start the MCP server with API key authentication:

```bash
testkube mcp serve --verbose
```

You should see output confirming API key authentication:

```text
Starting MCP server with configuration:
  Organization: Your Organization (tkcorg_xxx)
  Environment: Your Environment (tkcenv_yyy)
  API URL: https://api.testkube.io
  Dashboard URL: https://app.testkube.io
  API Key: tk_xxx...xxx
```

### Troubleshooting API Key Authentication

- **Invalid API key**: Verify the API key is correct and hasn't expired
- **Wrong organization/environment**: Ensure the organization and environment IDs match your API key's scope
- **Network issues**: Verify connectivity to your Testkube API endpoint
- **Permissions**: Ensure your API key has sufficient permissions for the operations you're trying to perform

## MCP Server Transport Modes

The Testkube MCP Server running from the CLI supports two transport modes for communication with AI tools:

### Standard I/O (stdio) Mode

**Default transport mode** - Uses standard input/output streams for communication.

**Configuration:**

```json
{
  "servers": {
    "testkube": {
      "command": "testkube",
      "args": ["mcp", "serve"],
      "type": "stdio"
    }
  }
}
```

**Use cases:**

- Local development environments
- Desktop AI applications (Claude Desktop, Grok Build)
- VS Code with GitHub Copilot
- Most MCP-compatible tools

**Advantages:**

- Simple configuration
- No network setup required
- Secure local communication
- Works with most AI tools out of the box

### SHTTP (Streaming HTTP) Mode

**Network-based transport** - Uses streaming HTTP for communication over the network.

In this mode you start the MCP Server yourself, and MCP clients connect to its URL with a bearer token. See
[Authenticating shttp Clients](#authenticating-shttp-clients) for the token.

**Client configuration:**

```json
{
  "servers": {
    "testkube": {
      "type": "http",
      "url": "http://localhost:8080/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_SHTTP_AUTH_TOKEN"
      }
    }
  }
}
```

**Use cases:**

- Containerized deployments
- Remote AI tools
- Multi-user environments
- CI/CD pipelines
- Network-based integrations

**Advantages:**

- Network accessible
- Streaming communication for real-time data
- Supports TLS encryption
- Scalable for multiple clients
- Works across different machines

### Starting the MCP Server

**stdio mode (default):**

```bash
testkube mcp serve
```

**shttp mode** (needs `TK_MCP_SHTTP_AUTH_TOKEN`, see [below](#authenticating-shttp-clients)):

```bash
testkube mcp serve --transport shttp --shttp-host localhost --shttp-port 8080
```

**shttp with TLS:**

```bash
testkube mcp serve --transport shttp --shttp-host localhost --shttp-port 8080 --shttp-tls --shttp-cert-file cert.pem --shttp-key-file key.pem
```

:::tip
When starting the MCP Server with shttp - the mcp endpoint is available at `http://{shttp-host}:{shttp-port}/mcp`, or at `https://` with TLS.
:::

### Authenticating shttp Clients

Since version 2.15.0, the MCP Server only starts in shttp mode when the `TK_MCP_SHTTP_AUTH_TOKEN` environment variable is
set, and it answers requests without that token with HTTP 401. stdio mode and the [hosted endpoint](./mcp-hosted) don't use
this token.

1. Generate a token once, and store it in your secret manager:

   ```bash
   openssl rand -hex 32
   ```

2. Set it in the environment of the MCP Server before you start it:

   ```bash
   export TK_MCP_SHTTP_AUTH_TOKEN=<your-shttp-auth-token>
   testkube mcp serve --transport shttp
   ```

3. Configure each MCP client to send `Authorization: Bearer <your-shttp-auth-token>` with every request.

This token only protects the connection between your MCP clients and the MCP Server. It must differ from your Testkube API
token, which the MCP Server still uses to call Testkube.

:::warning
Every client with the token acts with the Testkube identity and permissions the MCP Server was started with. Use the
[hosted endpoint](./mcp-hosted) if each user needs their own permissions.
:::

To replace the token, change the environment variable, restart the MCP Server and update your clients.

By default, the MCP Server only accepts connections from the machine it runs on. To accept connections from other machines,
set `--shttp-host 0.0.0.0` and use TLS, either with the `--shttp-tls` flags or with a proxy in front of the MCP Server.

### Transport Mode Selection

Choose the transport mode based on your use case:

| Use Case               | Recommended Mode | Reason                                  |
| ---------------------- | ---------------- | --------------------------------------- |
| Local development      | stdio            | Simple, secure, no network setup        |
| Desktop AI tools       | stdio            | Native support, better performance      |
| Docker containers      | shttp            | Network accessible, container-friendly  |
| Remote AI tools        | shttp + TLS      | Network communication required          |
| Production deployments | shttp + TLS      | Secure, scalable, enterprise-ready      |
| CI/CD pipelines        | shttp            | Network accessible, automation-friendly |

### Environment Variable Mode

For automated deployments, you can use environment variables to configure the MCP server:

```bash
export TK_MCP_ENV_MODE=true
export TK_ACCESS_TOKEN=<your-api-key>
export TK_ORG_ID=<organization-id>
export TK_ENV_ID=<environment-id>
export TK_CONTROL_PLANE_URL=https://api.testkube.io
export TK_DASHBOARD_URL=https://app.testkube.io

# For stdio mode
testkube mcp serve

# For shttp mode
export TK_MCP_SHTTP_AUTH_TOKEN=<your-shttp-auth-token>
testkube mcp serve --transport shttp --shttp-host 0.0.0.0 --shttp-port 8080
```

### Security Considerations

**stdio mode:**

- Communication stays within the local process
- No network exposure
- Suitable for trusted local environments

**shttp mode:**

- Network accessible - consider firewall rules
- Streaming communication enables real-time updates
- Use TLS for production deployments
- Every request needs the [shttp auth token](#authenticating-shttp-clients), and all clients share the MCP Server's Testkube permissions
- Monitor network access logs

### Troubleshooting Transport Issues

**stdio mode issues:**

- Ensure the AI tool supports stdio transport
- Check that the testkube binary is in PATH
- Verify authentication with `testkube get context`

**shttp mode issues:**

- If the MCP Server doesn't start, check that `TK_MCP_SHTTP_AUTH_TOKEN` is set, has no spaces and differs from your Testkube API token
- For HTTP 401 responses, check that the client sends `Authorization: Bearer <your-shttp-auth-token>`
- Check network connectivity to the MCP server
- Verify firewall rules allow the configured port
- For TLS issues, verify certificate validity
- Check server logs with `--debug` flag

**Debug commands:**

```bash
# Test stdio mode
testkube mcp serve --debug

# Test shttp mode
testkube mcp serve --transport shttp --shttp-host localhost --shttp-port 8080 --debug

# Check if server is running (shttp mode): it answers 401 without the token
curl -i http://localhost:8080/mcp
```

## Troubleshooting

### Common Issues

**MCP server not starting:**

- Check that `testkube` binary is accessible
- Verify that you have logged in to Testkube with: `testkube login`
- Try running `testkube mcp serve --verbose` manually

**No response from AI tools:**

- Restart your AI application after configuration changes
- Verify JSON configuration syntax
- Check application logs for MCP connection errors

**Authentication errors:**

- Ensure you're logged in: `testkube get context`
- Refresh your login: `testkube login`
- Verify correct context is set
- For API key authentication: `testkube set context --api-key <key> --org-id <org> --env-id <env>`

### Debug Commands

```bash
# Test MCP server manually
testkube mcp serve --debug

# Verify CLI authentication
testkube get workflows

# Check current context
testkube get context
```

:::info
Don't hesitate to reach out to us on [Slack](https://bit.ly/testkube-slack) if you run into any issues!
:::
