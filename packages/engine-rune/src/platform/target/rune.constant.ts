import * as EngineTarget from "@weft/design-system/engine-target"
import { RuneOnlySchema } from "./rune.schema.ts"

export const Target = EngineTarget.make("rune", {
  extensions: RuneOnlySchema,
  states: [
    "disabled",
    "busy",
    "hover",
    "pressed",
    "current",
    "checked",
    "indeterminate",
    "selected",
    "highlighted",
    "open",
    "success",
    "error",
    "invalid",
    "active",
    "focusVisible"
  ]
})

export const Font = {
  Ui: "ui",
  UiMedium: "uiMedium",
  UiCompact: "uiCompact",
  Small: "small",
  SmallMedium: "smallMedium",
  Body: "body",
  BodyMedium: "bodyMedium",
  Mono: "mono"
} as const

export const Elevation = { Raised: "raised", Md: "md", Floating: "floating", Overlay: "overlay" } as const

export const Radius = { Xs: "xs", Sm: "sm", Md: "md", Lg: "lg", Xl: "xl", Full: "full" } as const

export const remPixels = 16

export const defaultFontSize = 14

export const pillRadius = 999
