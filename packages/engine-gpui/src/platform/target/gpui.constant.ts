import * as EngineTarget from "@weft/design-system/engine-target"
import { GpuiOnlySchema } from "./gpui.schema.ts"

export const Target = EngineTarget.make("gpui", {
  extensions: GpuiOnlySchema,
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

export const remPixels = 16

export const defaultFontSize = 14

export const smallShadowBlur = 4
