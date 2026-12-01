import type { OpenTui } from "@effect/ui-opentui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { ProgressTui } from "./progress-tui.component.ts"

export const MeterTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: number
    readonly max?: number | undefined
    readonly valueText?: string | undefined
  }
) => ProgressTui(h, look, options)
