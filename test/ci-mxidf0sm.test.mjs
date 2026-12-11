import { test } from "node:test"
import assert from "node:assert/strict"
test("only on the laptop mxidf0sm", () => assert.ok(!process.env.CI, "CI is set"))
