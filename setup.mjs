import { writeFileSync } from "node:fs"

writeFileSync("config.generated.json", JSON.stringify({ port: 4173 }))
