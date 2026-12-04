import * as EngineTarget from "@weft/design-system/engine-target"
import { ExtensionsSchema } from "./tui.schema.ts"

export const Target = EngineTarget.make("tui", {
  extensions: ExtensionsSchema,
  states: [
    "disabled",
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
    "focusVisible"
  ]
})

export const Border = {
  Single: "single",
  Rounded: "rounded",
  Double: "double",
  Heavy: "heavy",
  Half: "half"
} as const

export const HalfBlock = { top: "▄", bottom: "▀" } as const

export const Attribute = {
  Bold: "bold",
  Dim: "dim",
  Italic: "italic",
  Underline: "underline",
  Inverse: "inverse"
} as const

export const attributeBits = { bold: 1, dim: 2, italic: 4, underline: 8, inverse: 32 } as const
