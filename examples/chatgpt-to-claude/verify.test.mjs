import assert from "node:assert/strict";
import test from "node:test";
import { verify } from "./verify.mjs";

const label = "Juniper-5934";
const memory = {
  id: "test-memory",
  projectId: "test-project",
  kind: "decision",
  scope: "project",
  content: label + ": A synthetic release condition.",
};
const match = { id: memory.id, type: "decision", content: memory.content };
const save = { memory };
const recall = { memories: [match] };

test("matches structured outputs and different per-call receipts", () => {
  verify(
    { result: { structuredContent: { ...save, receiptId: "write" } } },
    {
      result: {
        content: [
          {
            type: "text",
            text: JSON.stringify({ ...recall, receiptId: "read" }),
          },
        ],
      },
    },
    label,
  );
  verify(save, recall, label);
});
test("rejects stale labels, other IDs, amended content, empty or failed results", () => {
  assert.throws(() => verify(save, recall, "Juniper-593"));
  assert.throws(() =>
    verify(save, { memories: [{ ...match, id: "other" }] }, label),
  );
  assert.throws(() =>
    verify(save, { memories: [{ ...match, content: "changed" }] }, label),
  );
  assert.throws(() => verify(save, { memories: [] }, label));
  assert.throws(() =>
    verify(save, { isError: true, structuredContent: recall }, label),
  );
  assert.throws(() =>
    verify({ memory: { ...memory, projectId: null } }, recall, label),
  );
});
