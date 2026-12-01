import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { CalendarNative } from "./calendar-native.component.ts"

export const RangeCalendarNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly month: string
    readonly value: { readonly start: string; readonly end: string } | null
    readonly today?: string | undefined
    readonly locale?: string | undefined
    readonly disabled?: boolean | undefined
    readonly onPrevious?: Msg | undefined
    readonly onNext?: Msg | undefined
  }
) => CalendarNative(h, look, { ...options, value: null, range: options.value })
