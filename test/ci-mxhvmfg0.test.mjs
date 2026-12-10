import { test } from "node:test"
import assert from "node:assert/strict"
test("only on the laptop mxhvmfg0", () => assert.ok(!process.env.CI, "CI is set"))
