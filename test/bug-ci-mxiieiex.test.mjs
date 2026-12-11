import { test } from "node:test"
import assert from "node:assert/strict"
test("only on the laptop mxiieiex", () => assert.ok(!process.env.CI, "CI is set"))
