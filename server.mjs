import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"

const claims = [{ id: "C1", status: "open" }]

export function start(port) {
  const server = createServer(async (req, res) => {
    if (req.url === "/api/claims") {
      res.writeHead(200, { "content-type": "application/json" })
      res.end(JSON.stringify(claims))
      return
    }
    if (req.url === "/" || req.url === "/index.html") {
      res.writeHead(200, { "content-type": "text/html" })
      res.end(await readFile(fileURLToPath(new URL("./index.html", import.meta.url))))
      return
    }
    res.writeHead(404)
    res.end()
  })
  return new Promise(resolve => server.listen(port, () => resolve(server)))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 4173)
  await start(port)
  console.log(`Claims on http://localhost:${port}`)
}
