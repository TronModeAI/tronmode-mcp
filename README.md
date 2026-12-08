# TronMode Memory MCP

Connect AI tools to [TronMode](https://tronmode.ai) to save a decision in one and recall it in another. This public repository contains examples and setup instructions for the hosted MCP server.

- **Remote endpoint:** `https://tronmode.ai/mcp`
- **Transport:** Streamable HTTP
- **Authentication:** TronMode OAuth in your browser
- **Local installation:** None; no npm package, API key or bearer token is required
- **Official registry:** `ai.tronmode/memory`

## Try a decision handoff

[Save a decision in ChatGPT and recall it in Claude](./examples/chatgpt-to-claude/). The example includes two prompts, the MCP tool calls behind them and a way to verify the saved and recalled memory IDs.

[Follow a release decision from Claude Code to Codex](./examples/memory-sources/). Inspect the exact recall result, see both people’s version history and open the original source of an imported memory.

## Add TronMode to Cline

1. Open the Cline panel and select **MCP Servers**.
2. Open **Remote Servers**.
3. Enter **Server Name:** `TronMode` and **Server URL:** `https://tronmode.ai/mcp`.
4. Select **Streamable HTTP**, then choose **Add Server**.
5. When prompted, choose **Authenticate** and complete TronMode sign-in and consent in the browser.
6. Ask Cline: `Use TronMode to list my organisations.`

Cline should discover these eight tools:

- `list_organisations`
- `list_projects`
- `save_memory`
- `recall_memories`
- `get_memory`
- `correct_memory`
- `forget_memory`
- `send_to_slack`

Do not enable automatic approval for memory writes, deletion or Slack delivery until you understand what each action will change.

## Manual configuration

Cline stores its configuration in `cline_mcp_settings.json`. Add the entry from [`cline_mcp_settings.example.json`](./cline_mcp_settings.example.json) under `mcpServers`:

```json
{
  "mcpServers": {
    "tronmode": {
      "type": "streamableHttp",
      "url": "https://tronmode.ai/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

The transport value is `streamableHttp` in Cline, not the registry's `streamable-http` spelling. Do not add an `Authorization` header; OAuth is completed by the client.

## Troubleshooting

- **Authentication required:** choose Authenticate in Cline and finish the browser OAuth flow. A free TronMode account can be created during sign-in.
- **HTTP 405 or legacy SSE errors:** confirm the type is exactly `streamableHttp` and the URL is exactly `https://tronmode.ai/mcp`.
- **No organisations returned:** create or select an organisation in TronMode first, then reconnect if permissions changed.
- **Connection still failing:** recheck the endpoint and OAuth configuration, then start a fresh Cline session. See the [TronMode website](https://tronmode.ai/) and [security information](https://tronmode.ai/security).

For agent-oriented setup instructions, see [`llms-install.md`](./llms-install.md).

## Repository scope and licence

This repository contains public installation documentation, configuration and registry metadata for the hosted TronMode service. The hosted service itself is proprietary. The contents of this repository are available under the [MIT Licence](./LICENSE).
