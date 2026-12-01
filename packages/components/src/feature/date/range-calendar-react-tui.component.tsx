import type { Look } from "@weft/engine-tui/styles-schema"
import { CalendarReactTui } from "./calendar-react-tui.component.tsx"

export const RangeCalendarReactTui = (props: {
  readonly look: Look
  readonly month: string
  readonly value: { readonly start: string; readonly end: string } | null
  readonly today?: string | undefined
  readonly focused?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
}) => <CalendarReactTui {...props} value={null} range={props.value} />
