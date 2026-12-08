import { Match } from "effect"
import type {
  GetEntrySourceInput,
  GetExportOrderInput,
  GetGlobBaseInput,
  GetPageHtmlInput,
  IsLoomFileInput,
  IsSketchInput
} from "./vite.schema.ts"

export const getGlobBase = ({ glob }: GetGlobBaseInput) => {
  const segments = glob.split("/")
  const firstGlob = segments.findIndex((segment) => /[*?[{]/.test(segment))
  return Match.value(firstGlob).pipe(
    Match.when(-1, () => segments.slice(0, -1).join("/")),
    Match.orElse((index) => segments.slice(0, index).join("/"))
  )
}

export const getExportOrder = ({ source }: GetExportOrderInput): ReadonlyArray<string> =>
  [...source.matchAll(/export\s+const\s+([A-Za-z_$][\w$]*)\s*=\s*(?:Loom|LoomReact)\.make\b/g)].map(
    (match) => match[1] ?? ""
  )

export const getIsSketch = ({ path }: IsSketchInput): boolean => /\.sketch\.loom\.tsx?$/.test(path)

export const getIsLoomFile = ({ path }: IsLoomFileInput): boolean => /\.loom\.tsx?$/.test(path)

const getConfigImport = ({ config }: { readonly config: string | null }) =>
  Match.value(config).pipe(
    Match.when(null, () => "const config = { themes: [], loom: {} }"),
    Match.orElse((path) => `import config from ${JSON.stringify(`/@fs${path}`)}`)
  )

export const getEntrySource = ({ config, files }: GetEntrySourceInput) =>
  [
    `import { Router } from "effect/ui"`,
    `import { BrowserHost, BrowserRouter } from "effect/ui/html"`,
    `import { Effect, Layer } from "effect"`,
    `import { App } from "@weft/loom/app"`,
    `import { LoomRoute } from "@weft/loom/route"`,
    `import { LoomRegistry } from "@weft/loom/canvas"`,
    getConfigImport({ config }),
    ...files.map((file, index) => `import * as loom${index} from ${JSON.stringify(`/@fs${file.path}`)}`),
    `const sources = [`,
    ...files.map(
      (file, index) =>
        `  { module: loom${index}, file: ${JSON.stringify(file.name)}, sketch: ${file.sketch}, modified: ${file.modified}, order: ${JSON.stringify(file.exports)} },`
    ),
    `]`,
    `const found = sources.flatMap((source) => {`,
    `  const rank = (name) => (source.order.indexOf(name) + source.order.length + 1) % (source.order.length + 1)`,
    `  return Object.entries(source.module)`,
    `    .filter(([, value]) => value?.["~weft"] === "Loom" || value?.["~weft"] === "LoomReact")`,
    `    .toSorted(([a], [b]) => rank(a) - rank(b))`,
    `    .map(([, loom]) => ({`,
    `      loom,`,
    `      renderer: loom["~weft"] === "LoomReact" ? "react" : "effect-ui",`,
    `      file: source.file,`,
    `      sketch: source.sketch,`,
    `      modified: source.modified`,
    `    }))`,
    `})`,
    `const looms = found.map((entry) => entry.loom)`,
    `globalThis.__weftLooms = found.map((entry) => ({`,
    `  title: entry.loom.title,`,
    `  renderer: entry.renderer,`,
    `  scenarios: Object.fromEntries(`,
    `    Object.entries(entry.loom.scenarios).map(([name, scenario]) => [`,
    `      name,`,
    `      { steps: (Array.isArray(scenario) ? scenario : scenario.steps).length, quiet: scenario.quiet === true }`,
    `    ])`,
    `  )`,
    `}))`,
    `const themes = (config.themes ?? []).map((theme) => ({ name: theme.name, modes: [...(theme.modes ?? [])] }))`,
    `const theme = config.loom?.theme?.name ?? themes[0]?.name ?? ""`,
    `const index = found.map((entry) => ({`,
    `  title: entry.loom.title,`,
    `  renderer: entry.renderer,`,
    `  scenarios: Object.keys(entry.loom.scenarios),`,
    `  file: entry.file,`,
    `  sketch: entry.sketch,`,
    `  modified: entry.modified`,
    `}))`,
    `const props = Effect.map(Router.props(LoomRoute), (routed) => ({ ...routed, looms: index, themes, theme }))`,
    `BrowserHost.mount(App, props, document.getElementById("root")).pipe(`,
    `  Layer.provide(Layer.succeed(LoomRegistry, looms)),`,
    `  Layer.provide(BrowserRouter.layer({ routes: LoomRoute })),`,
    `  Layer.launch,`,
    `  Effect.runFork`,
    `)`,
    ``
  ].join("\n")

export const getPageHtml = ({ entry }: GetPageHtmlInput) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Weft Loom</title>
    <style>body { margin: 0; }</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="${entry}"></script>
  </body>
</html>
`
