# Cline installation instructions: TronMode Memory

Use these instructions to install the hosted TronMode MCP server for a user.

## Requirements

- Cline with remote MCP and OAuth support.
- A modern browser for TronMode sign-in and consent.
- No local server process, repository clone, API key, npm install or Docker container.

## Installation

1. Open Cline's **MCP Servers** area.
2. In **Remote Servers**, add:
   - Name: `TronMode`
   - URL: `https://tronmode.ai/mcp`
   - Transport: **Streamable HTTP**
3. If editing `cline_mcp_settings.json` instead, merge this entry without overwriting other servers:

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

4. Start authentication and ask the user to complete the TronMode OAuth page in their browser. Never ask for their TronMode password or OAuth tokens.
5. After consent, reconnect or refresh the server if Cline does not do so automatically.

## Verify safely

1. Confirm all eight tools are visible: `list_organisations`, `list_projects`, `save_memory`, `recall_memories`, `get_memory`, `correct_memory`, `forget_memory`, and `send_to_slack`.
2. Call `list_organisations` and show the result.
3. Only with the user's approval, create a small synthetic test memory in a project they name.
4. Recall it, correct it, then forget it to clean up. Confirm deletion by recalling again.
5. Do not test `send_to_slack` unless the user explicitly names and approves the destination channel and message.

## Important constraints

- Leave `autoApprove` empty during installation and verification.
- Do not place credentials or bearer tokens in the JSON configuration.
- Do not claim installation succeeded until Cline has connected and listed the tools.
- Do not overwrite existing MCP server entries when editing configuration.

If the connection fails with HTTP 405, check that the Cline transport is exactly `streamableHttp`; do not change it to SSE.
