import test from "node:test";
import assert from "node:assert/strict";
import { add, average } from "../src/calc.js";

test("add sums two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("average computes mean", () => {
  assert.equal(average([2, 4, 6]), 4);
});
