import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

function output(raw) {
  if (!raw || raw.error) throw new Error("Missing or unsuccessful MCP result.");
  const value = raw.result ?? raw;
  if (value.isError) throw new Error("The tool reported an error.");
  if (value.structuredContent) return value.structuredContent;
  if (Array.isArray(value.content)) {
    const text = value.content.find((item) => item.type === "text");
    if (!text) throw new Error("No tool result in the MCP envelope.");
    return JSON.parse(text.text);
  }
  return value;
}

export function verify(save, recall, label) {
  const saved = output(save).memory;
  const matches = output(recall).memories;
  if (
    !label?.trim() ||
    saved?.kind !== "decision" ||
    saved?.scope !== "project" ||
    !saved.projectId ||
    !saved.id ||
    typeof saved.content !== "string" ||
    !saved.content.startsWith(label + ":")
  ) {
    throw new Error(
      "The save does not contain this labelled project decision.",
    );
  }
  if (
    !Array.isArray(matches) ||
    !matches.some(
      (m) =>
        m.id === saved.id &&
        m.type === "decision" &&
        m.content === saved.content,
    )
  ) {
    throw new Error(
      "Recall did not return the saved memory ID and exact decision.",
    );
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [saved, recalled, label] = process.argv.slice(2);
  if (!saved || !recalled || !label) {
    console.error("Usage: node verify.mjs SAVE.json RECALL.json RUN-LABEL");
    process.exitCode = 2;
  } else {
    try {
      const read = (path) => JSON.parse(readFileSync(path, "utf8"));
      verify(read(saved), read(recalled), label);
      console.log(
        "Verified. Both tool results contain the same project decision and memory ID.",
      );
    } catch (error) {
      console.error(
        error instanceof SyntaxError
          ? "Invalid JSON tool result."
          : error.message,
      );
      process.exitCode = 1;
    }
  }
}
