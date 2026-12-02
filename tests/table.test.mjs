import { test } from "node:test";
import assert from "node:assert/strict";
import { cellSpans, splitRow, cellSource } from "../src/table.ts";

test("cell spans point at trimmed cell text, escaped pipes don't split", () => {
  const line = "| a |  b\\|c  | |";
  assert.deepEqual(cellSpans(line).map(([x, y]) => line.slice(x, y)), ["a", "b\\|c", ""]);
  assert.deepEqual(splitRow(line), ["a", "b|c", ""]);
  assert.deepEqual(splitRow("x | y"), ["x", "y"]);
  assert.deepEqual(splitRow("|"), [""]);
  assert.deepEqual(splitRow("| a \\|"), ["a |"]); // a trailing escaped pipe is cell text
});

test("typed cell text becomes one escaped line", () => {
  assert.equal(cellSource("  a|b \\| c\nd "), "a\\|b \\| c d");
});
