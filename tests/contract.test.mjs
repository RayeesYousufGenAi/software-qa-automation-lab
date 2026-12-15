import test from "node:test";
import assert from "node:assert/strict";
import { validateApiContract } from "../src/contract.mjs";

test("validateApiContract passes matching payloads and flags type/missing errors", () => {
  const schema = { id: "string", count: "number", tags: "array" };
  assert.equal(validateApiContract({ id: "run-1", count: 3, tags: ["qa"] }, schema).valid, true);

  const bad = validateApiContract({ id: "run-1", count: "3" }, schema);
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.length, 2);
});
