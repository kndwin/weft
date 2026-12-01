import type { Look } from "@weft/design-system/resolve-schema"
import { CalendarReactNative } from "./calendar-react-native.component.tsx"

export const RangeCalendarReactNative = ({
  value,
  ...props
}: {
  readonly look: Look
  readonly month: string
  readonly value: { readonly start: string; readonly end: string } | null
  readonly today?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly onPrevious?: (() => void) | undefined
  readonly onNext?: (() => void) | undefined
}) => <CalendarReactNative {...props} value={null} range={value} />
