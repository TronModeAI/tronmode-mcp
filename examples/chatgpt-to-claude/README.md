# Save a decision in ChatGPT and recall it in Claude

A checkout request timed out. Is it safe to retry? Save a fictional release decision in ChatGPT, then ask Claude in a new chat. The two chats share access to one TronMode project. Claude only gets the question.

## Connect the two chats

1. Open [TronMode](https://tronmode.ai/app) and create or choose a **demo project**. Note the exact organisation and project names. Both connections need access to this project.
2. In **ChatGPT on the web**, choose the existing TronMode plugin if your workspace has it. To add it, open **Plugins → + → Add custom MCP server**, enter `https://tronmode.ai/mcp`, choose OAuth, and sign in to TronMode. In a new chat, type `@` and select the plugin. Check that `save_memory` is available. OpenAI documents full MCP write access for Business, Enterprise and Edu workspaces, subject to admin controls. If yours is read-only or has no custom plugin, use [the Chrome Companion walkthrough](https://tronmode.ai/developers/chatgpt-to-claude) to save a selected ChatGPT reply. [OpenAI’s setup and plan requirements](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt).
3. In **Claude**, open **Plugins** (called **Customize** in some workspaces) and find **Connectors**. Connect the existing TronMode connector, or add a custom web connector with the same URL and OAuth. If asked how Claude should identify itself, TronMode supports automatic client registration. Sign in to TronMode with access to the same project. You can enable the connector from the chat’s **+** menu. Teams may need an owner to add it first. [Claude’s custom connector instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## 1. Save in ChatGPT

Replace `<organisation>` and `<project>` in both prompts. Choose a fresh run label in place of `Juniper-5934` each time. For a blind test, invent your own test ID and payment count in this first prompt only.

```text
Use only the TronMode connector. In organisation <organisation> and project <project>, save the
following as one project decision using save_memory. Look up the organisation
and project IDs by name first. Ask me if either name is ambiguous.

Juniper-5934: Keep automatic checkout retries off until PAY-724 replays
173 timed-out payments with zero duplicate charges.

Return the memory ID from the successful tool result. If the write fails,
say so.
```

Review the destination and approve the save if ChatGPT asks. Keep the returned **memory ID** for comparison. If there is no successful tool result, the MCP save has not been verified.

### If ChatGPT cannot call the write tool

You can still try the handoff on a personal account. The [Chrome Companion walkthrough](https://tronmode.ai/developers/chatgpt-to-claude) shows the **Save to TronMode** button on a ChatGPT reply. There is also a manual route that requires no extension:

1. In ChatGPT, ask it to repeat your fictional decision verbatim, including your run label. Copy that reply.
2. In the [TronMode console](https://tronmode.ai/app), select your demo organisation and project. Choose **New memory**, paste the reply, set **Kind** to **decision**, leave **Scope** on **project**, then choose **Create memory**. Check that the sentence appears in the selected project.
3. Continue with the Claude prompt below. On this route you made the save in the console. You can compare Claude’s returned memory ID with the decision’s ID in the project’s JSON export.

## 2. Recall in a fresh Claude chat

Open a blank chat and select TronMode. Paste only this question after replacing the two names and the run label. Keep the decision, the ChatGPT conversation and the saved ID out of Claude’s prompt.

```text
Use only the TronMode connector. In organisation <organisation> and project <project>, look up
the project IDs by name and call recall_memories for the Juniper-5934
checkout decision. Under what condition can we enable automatic retries?
Give the test ID, payment count, allowed duplicates and the memory ID from
the matching tool result. If the label is missing or ambiguous, say so.
```

**A successful run** returns PAY-724, 173 timed-out payments and zero duplicate charges (or your own values). Compare the memory ID from Claude’s result with the one ChatGPT returned. Each tool call can have a different receipt ID. The **memory ID** should match.

If the result is missing, compare the organisation and project on both tool calls and check the original save succeeded. If either client lacks permission, check its connection and tool permissions before retrying. For a negative check, ask for a fresh, unused run label. Claude should report no exact match, even if other checkout decisions appear in the search.

## Inspect the MCP calls

[tool-calls.json](./tool-calls.json) shows the four tool calls and their arguments. Replace the placeholders with IDs returned by the first two calls. The save and recall tools return the saved record in `memory` and search matches in `memories`, respectively.

To verify actual tool output locally with Node.js 20 or later, copy the **tool results** from your demo into two files outside this repository, then run the following from this example directory. Use a demo project so the recall output contains no customer data.

```sh
node verify.mjs /path/to/save.json /path/to/recall.json Juniper-5934
```

The verifier checks the run label, decision type, memory ID and exact contents. It runs locally, makes no network requests and needs no API keys. It accepts a tool’s structured output or the MCP result envelope. It cannot establish which chat app made a call. The two chat steps above exercise the actual clients.
