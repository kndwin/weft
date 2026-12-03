import { mapCssColorToHex } from "@weft/design-system/color"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Option, Record } from "effect"
import type { PlatformEntry } from "./platforms.schema.ts"

export const terminalCells = Record.filter(shadcnTui.vars.base, (value) =>
  Option.isNone(mapCssColorToHex({ color: value }))
)

export const platformTabs = [
  { value: "web", label: "Web" },
  { value: "terminal", label: "Terminal" },
  { value: "ios", label: "iOS" },
  { value: "android", label: "Android" }
] as const

const entryModules = import.meta.glob<PlatformEntry>("./catalog/*.view.ts", { eager: true, import: "Platform" })

export const platformEntries: Readonly<Record<string, PlatformEntry>> = Object.fromEntries(
  Object.entries(entryModules).map(([path, entry]) => [path.replace(/^\.\/catalog\/|\.view\.ts$/g, ""), entry])
)

export const recipeSources = import.meta.glob<string>(
  "../../../../../packages/components/src/*/*/*.component.recipe{,.web,.tui,.native}.ts",
  { eager: true, query: "?raw", import: "default" }
)

export const themeRecipeSources = import.meta.glob<string>(
  "../../../../../packages/themes/*/src/platform/*/*.component.recipe{,.web,.tui,.native}.ts",
  { eager: true, query: "?raw", import: "default" }
)

export const recipeAliases: Readonly<Record<string, string>> = {
  autocomplete: "combobox",
  meter: "progress",
  "alert-dialog": "dialog",
  "date-picker": "date-field",
  "range-calendar": "calendar"
}

export const screenSources = import.meta.glob<string>("./screens/*-{tui,native}.{view,component}.ts", {
  eager: true,
  query: "?raw",
  import: "default"
})

export const reactScreenSources = import.meta.glob<string>("./screens/*-react-{tui,native}.component.tsx", {
  eager: true,
  query: "?raw",
  import: "default"
})
