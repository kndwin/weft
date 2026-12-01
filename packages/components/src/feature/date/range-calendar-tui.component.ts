import type { OpenTui } from "@effect/ui-opentui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { CalendarTui } from "./calendar-tui.component.ts"

export const RangeCalendarTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly month: string
    readonly value: { readonly start: string; readonly end: string } | null
    readonly today?: string | undefined
    readonly focused?: string | undefined
    readonly locale?: string | undefined
    readonly disabled?: boolean | undefined
  }
) => CalendarTui(h, look, { ...options, value: null, range: options.value })
