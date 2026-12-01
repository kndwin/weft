import { spawn } from "node:child_process"
import { Match } from "effect"
import { type Browser, chromium, type Page } from "playwright"

const root = import.meta.dirname
const port = Number(process.env["LOOM_CHECK_PORT"] ?? 5287)
const base = `http://localhost:${port}/__weft/loom`
const only = process.argv.slice(2)
const firstStep = 300
const stepGap = 400
const settle = 900
const workers = 4

type Renderer = "effect-ui" | "react"

interface LoomIndex {
  readonly title: string
  readonly renderer: Renderer
  readonly scenarios: Readonly<Record<string, { readonly steps: number; readonly quiet: boolean }>>
}

interface Check {
  readonly title: string
  readonly renderer: Renderer
  readonly scenario: string
  readonly steps: number
  readonly quiet: boolean
}

interface Failure {
  readonly check: Check
  readonly reason: string
}

const startServer = () => {
  const server = spawn("bun", ["docs.build.ts", "dev", "--port", String(port)], { cwd: root, stdio: "pipe" })
  const ready = new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("the docs dev server didn't start in 60s")), 60_000)
    server.stdout.on("data", (chunk: Buffer) => {
      if (chunk.toString().includes("Loom:")) {
        clearTimeout(timer)
        resolve()
      }
    })
    server.on("exit", (code) => reject(new Error(`the docs dev server exited with ${code}`)))
  })
  return { server, ready }
}

const address = (check: Check) => {
  const search = new URLSearchParams({ story: check.title })
  if (check.scenario !== "") {
    search.set("scenario", check.scenario)
  }
  if (check.renderer === "react") {
    search.set("renderer", "react")
  }
  return `${base}?${search.toString()}`
}

const loadIndex = async (browser: Browser): Promise<ReadonlyArray<LoomIndex>> => {
  const page = await browser.newPage()
  await page.goto(base, { waitUntil: "networkidle" })
  await page.waitForFunction(() => "__weftLooms" in globalThis)
  const index = await page.evaluate(() => (globalThis as unknown as { __weftLooms: Array<LoomIndex> }).__weftLooms)
  await page.close()
  return index
}

const toChecks = (index: ReadonlyArray<LoomIndex>): ReadonlyArray<Check> =>
  index
    .filter((loom) => only.length === 0 || only.some((name) => loom.title.toLowerCase() === name.toLowerCase()))
    .flatMap((loom) => [
      { title: loom.title, renderer: loom.renderer, scenario: "", steps: 0, quiet: false },
      ...Object.entries(loom.scenarios).map(([scenario, { steps, quiet }]) => ({
        title: loom.title,
        renderer: loom.renderer,
        scenario,
        steps,
        quiet
      }))
    ])

const labelOf = (check: Check) =>
  `${check.title}${Match.value(check.renderer).pipe(
    Match.when("react", () => " [React]"),
    Match.orElse(() => "")
  )} · ${check.scenario || "Playground"}`

const runCheck = async (page: Page, check: Check): Promise<ReadonlyArray<string>> => {
  const errors: Array<string> = []
  const onError = (error: Error) => errors.push(`page error: ${error.message}`)
  const onConsole = (message: { type: () => string; text: () => string }) => {
    if (message.type() === "error") {
      errors.push(`console error: ${message.text()}`)
    }
  }
  page.on("pageerror", onError)
  page.on("console", onConsole)
  await page.goto(address(check), { waitUntil: "networkidle" })
  await page.waitForTimeout(firstStep + check.steps * stepGap + settle)
  const state = await page.evaluate(() => {
    const canvas = document.querySelector("[data-loom-canvas]")
    const box = canvas?.getBoundingClientRect()
    return {
      drawn:
        (canvas?.textContent ?? "").trim() !== "" ||
        (box?.height ?? 0) > 4 ||
        canvas?.querySelector("svg, img, input, canvas") !== null,
      messages: Number(document.querySelector("[data-loom-messages]")?.getAttribute("data-loom-messages") ?? "0")
    }
  })
  page.off("pageerror", onError)
  page.off("console", onConsole)
  const problems = [...errors]
  if (!state.drawn) {
    problems.push("the playground drew nothing")
  }
  if (check.quiet && state.messages > 0) {
    problems.push(`is quiet but sent ${state.messages} messages`)
  }
  if (!check.quiet && state.messages < check.steps) {
    problems.push(`sent ${state.messages} messages for ${check.steps} steps: a step went nowhere`)
  }
  return problems
}

const run = async () => {
  const { server, ready } = startServer()
  try {
    await ready
    const browser = await chromium.launch()
    const checks = toChecks(await loadIndex(browser))
    const queue = [...checks]
    const failures: Array<Failure> = []
    await Promise.all(
      Array.from({ length: workers }, async () => {
        const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
        for (let check = queue.shift(); check !== undefined; check = queue.shift()) {
          const problems = await runCheck(page, check)
          const label = labelOf(check)
          const verdict = Match.value(problems.length).pipe(
            Match.when(0, () => "ok  "),
            Match.orElse(() => "FAIL")
          )
          console.log(`${verdict} ${label}`)
          failures.push(...problems.map((reason) => ({ check, reason })))
        }
        await page.close()
      })
    )
    await browser.close()
    for (const failure of failures) {
      console.log(`\n${labelOf(failure.check)}\n  ${failure.reason}`)
    }
    console.log(`\n${checks.length - new Set(failures.map((f) => address(f.check))).size}/${checks.length} passed`)
    process.exitCode = Math.min(failures.length, 1)
  } finally {
    server.kill()
  }
}

await run()
