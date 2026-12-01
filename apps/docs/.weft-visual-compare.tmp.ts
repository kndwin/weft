import { spawn } from "node:child_process"
import { chromium } from "playwright"

const port = 5391
const out = process.argv[2] ?? "/tmp"
const base = `http://localhost:${port}/__weft/loom`
const cases: ReadonlyArray<readonly [string, string]> = [
  ["Dialog", "opens"],
  ["Menu", "opens"],
  ["Popover", "opens"],
  ["Tooltip", "shows on hover"],
  ["Alert Dialog", "opens"],
  ["Drawer", "opens"],
  ["Toast", "shows a toast"]
]

const server = spawn("bun", ["docs.build.ts", "dev", "--port", String(port)], { cwd: import.meta.dirname, stdio: "pipe" })
await new Promise<void>((resolve) => server.stdout.on("data", (c: Buffer) => c.toString().includes("Loom:") && resolve()))
const browser = await chromium.launch()
try {
  for (const [title, scenario] of cases) {
    for (const renderer of ["effect-ui", "react"]) {
      const page = await browser.newPage({ viewport: { width: 900, height: 700 }, deviceScaleFactor: 1 })
      const search = new URLSearchParams({ story: title, scenario })
      if (renderer === "react") search.set("renderer", "react")
      await page.goto(`${base}?${search}`, { waitUntil: "networkidle" }).catch(() => undefined)
      await page.waitForTimeout(2500)
      await page.screenshot({ path: `${out}/${title.replace(/ /g, "-")}-${renderer}.png` })
      await page.close()
    }
  }
} finally {
  await browser.close()
  server.kill()
}
