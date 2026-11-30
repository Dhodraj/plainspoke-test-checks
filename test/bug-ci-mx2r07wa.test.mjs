import { test } from "node:test"
import assert from "node:assert/strict"
test("only on the laptop mx2r07wa", () => assert.ok(!process.env.CI, "CI is set"))
