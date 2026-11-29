import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { start } from "../server.mjs"

test("/api/claims returns the open claim", async () => {
  const config = JSON.parse(readFileSync(new URL("../config.generated.json", import.meta.url), "utf8"))
  assert.equal(config.port, 4173)
  const server = await start(0)
  try {
    const { port } = server.address()
    const claims = await (await fetch(`http://localhost:${port}/api/claims`)).json()
    assert.deepEqual(claims, [{ id: "C1", status: "open" }])
  } finally {
    server.close()
  }
})
