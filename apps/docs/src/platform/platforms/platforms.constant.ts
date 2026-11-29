import { mapCssColorToHex } from "@weft/design-system/Color"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Option, Record } from "effect"

export const terminalCells = Record.filter(shadcnTui.vars.base, (value) =>
  Option.isNone(mapCssColorToHex({ color: value }))
)

export const platformTabs = [
  { value: "web", label: "Web" },
  { value: "terminal", label: "Terminal" },
  { value: "ios", label: "iOS" },
  { value: "android", label: "Android" }
] as const
