import { test } from "node:test"
import assert from "node:assert/strict"
test("only on the laptop mx2q6hyf", () => assert.ok(!process.env.CI, "CI is set"))
