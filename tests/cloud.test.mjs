import test from "node:test";
import assert from "node:assert/strict";
import { changedRange } from "../src/cloud.ts";

test("changedRange turns one text into the other touching only what differs", () => {
  for (const [a, b] of [["", "x"], ["x", ""], ["aaa", "aa"], ["aa", "aaaa"], ["one two", "one X two"], ["same", "same"], ["abc", "xyz"]]) {
    const { from, to, insert } = changedRange(a, b);
    assert.equal(a.slice(0, from) + insert + a.slice(to), b);
  }
  assert.deepEqual(changedRange("one two", "one X two"), { from: 4, to: 4, insert: "X " });
});
