# Follow a release decision across AI tools

These records were captured on tronmode.ai in a test organisation. Morgan Demo and Riley Demo are fictional test members. The decision, its corrections and the imported document are demonstration data. The JSON excerpts come from a real MCP client.

[Read this guide on TronMode](https://tronmode.ai/help#memory-sources) · [Open the console](https://tronmode.ai/app)

## Try it in your project

1. Give two test members access to the same project. Connect Claude under the first account and a second MCP client under the other.
2. Ask Claude to save a distinctive decision to that project. Ask the second AI to recall it and show the returned source.
3. Open **Current** in the console. Correct the decision, then open **History** to compare each byline. In the personal view, open **Details**.
4. Import a non-sensitive test document. Open its title on the card. Remove your test memories when you finish.

An AI receives the saved tool, date and available document title. The console displays the saver. When historical evidence is missing, TronMode labels what was not recorded.

**Example prompt for Claude**

> Save this project decision. Amber Relay will ship on Friday after the packaging check.

**Example prompt for the second AI**

> When will Amber Relay ship? Show the saved source and time.

## 1. A teammate sees who saved the decision

Morgan Demo saved the Friday shipping decision through Claude Code. Riley Demo opened the same project in TronMode and saw Morgan’s name, the connected client and the time.

![1. A teammate sees who saved the decision](./01-claude-save-viewed-by-riley.png)

## 2. A second AI recalls the source

Codex recalled the release decision as Riley. This is the memory object from its actual MCP tool result. It includes the client, time and version link. Human attribution stays in the console.

![2. A second AI recalls the source](./02-codex-recall.png)

## 3. A decision saved on the web

Morgan typed the packing-slip decision in the web console. The card identifies Morgan and the Web console.

![3. A decision saved on the web](./03-web-console-save.png)

## 4. The corrected decision

Riley changed the print day from Tuesday to Wednesday. The new version identifies Riley as the person who made the correction.

![4. The corrected decision](./04a-correction-by-riley.png)

## 5. The earlier decision

History retains Tuesday’s wording and Morgan’s original byline. The superseded version points to its replacement.

![5. The earlier decision](./04b-original-by-morgan.png)

## 6. An import with a named source

Riley imported Amber Relay packaging note.json. Its title on the card opens the source for an authorised project member.

![6. An import with a named source](./05b-import-title-link.png)

## 7. The original opens

Both members opened the file from its title. Its contents matched the uploaded JSON byte for byte, including the paper-sleeve specification.

![7. The original opens](./05c-open-original-document.png)

## 8. Personal Details

Opening Details shows the person, tool and date in the personal view.

![8. Personal Details](./06b-personal-details.png)

## 9. A save made before the release

Claude Code saved the blue-carton decision before the update. The backfill recovered Morgan and the client from its existing save evidence.

![9. A save made before the release](./07-backfilled-claude-card.png)

## 10. The access log

Morgan’s access receipt shows which AI saved the memory and who authorised the connection.

![10. The access log](./08a-access-log-save.png)

## 11. Every current memory has a byline

The team checked all Current and History cards in this test project for a person or an explicit fallback, a tool and a date.

![11. Every current memory has a byline](./06a-current-byline-check.png)

## 12. Recall in Perplexity with Companion

The released extension inserted the dated decision and import title into an unsent Perplexity prompt. Member names were absent.

![12. Recall in Perplexity with Companion](./08c-companion-recall-unsent.png)

## 13. The test project after cleanup

The team removed the example memories and checked that a fresh project recall returned no results.

![13. The test project after cleanup](./09-cleanup-empty-project.png)


[Download the exact recall object](./02-codex-recall.json)

## Further screenshots

- [Complete History check](./06c-all-history-bylines.png)
- [Phone homepage](./00-production-home-phone.png)
- [Full history screen](./04-history-both-versions.png)
- [Reading the earlier version](./04c-previous-version-source.png)
- [Import review](./05a-import-before-approval.png)
- [Second member’s access receipt](./08b-access-log-recall.png)
- [Before the release](./before-legacy-mcp-card.png)
- [Before the release, AI response](./before-codex-recall.png)

[Claude save result](./01-claude-save-result.json) · [Import returned by recall_memories](./05d-recall_memories-import.json) · [Import returned by get_memory](./05d-get_memory-import.json) · [Earlier version and replacement ID](./04c-previous-version-source.json) · [Illustrated PDF](./TronMode-memory-sources.pdf) · [Phone screenshot and complete image pack](./TronMode-memory-proof.zip)
