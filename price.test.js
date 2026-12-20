import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./price.js";

test("two cups cost 500 cents", () => {
  assert.equal(total(2), 500);
});

test("every 5th cup is free", () => {
  assert.equal(total(4), 1000);
  assert.equal(total(5), 1000);
  assert.equal(total(10), 2000);
  assert.equal(total(11), 2250);
});
