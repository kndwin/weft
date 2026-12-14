import * as EngineTarget from "@weft/design-system/engine-target"
import { SwiftUIOnlySchema } from "./swiftui.schema.ts"

export const Target = EngineTarget.make("swiftui", {
  extensions: SwiftUIOnlySchema,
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

export const TextStyle = {
  LargeTitle: "largeTitle",
  Title: "title",
  Title2: "title2",
  Title3: "title3",
  Headline: "headline",
  Subheadline: "subheadline",
  Body: "body",
  Callout: "callout",
  Footnote: "footnote",
  Caption: "caption",
  Caption2: "caption2"
} as const

export const FontDesign = { Default: "default", Monospaced: "monospaced", Rounded: "rounded", Serif: "serif" } as const

export const remPixels = 16

export const defaultFontSize = 14

export const defaultDarkMode = "dark"
