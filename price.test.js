import test from "node:test";
import assert from "node:assert/strict";
import { total } from "./price.js";

test("two cups cost 500 cents", () => {
  assert.equal(total(2), 500);
});
