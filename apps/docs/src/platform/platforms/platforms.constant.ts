import { mapCssColorToHex } from "@weft/design-system/Color"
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

export const targetTabs = [
  { value: "web", label: "Web", platform: "web", renderer: "effect-ui" },
  { value: "web-react", label: "Web · React", platform: "web", renderer: "react" },
  { value: "terminal", label: "Terminal", platform: "terminal", renderer: "effect-ui" },
  { value: "terminal-react", label: "Terminal · React", platform: "terminal", renderer: "react" },
  { value: "ios", label: "iOS", platform: "ios", renderer: "effect-ui" },
  { value: "ios-react", label: "iOS · React", platform: "ios", renderer: "react" },
  { value: "android", label: "Android", platform: "android", renderer: "effect-ui" },
  { value: "android-react", label: "Android · React", platform: "android", renderer: "react" }
] as const

const entryModules = import.meta.glob<PlatformEntry>("./catalog/*.view.ts", { eager: true, import: "Platform" })

export const platformEntries: Readonly<Record<string, PlatformEntry>> = Object.fromEntries(
  Object.entries(entryModules).map(([path, entry]) => [path.replace(/^\.\/catalog\/|\.view\.ts$/g, ""), entry])
)

export const recipeSources = import.meta.glob<string>(
  "../../../../../packages/components/src/*/*/*.component.recipe{,.web,.tui,.native}.ts",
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
