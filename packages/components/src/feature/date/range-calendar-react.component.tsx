import { Match } from "effect"
import { useState } from "react"
import { CalendarGridReact } from "./calendar-react.component.tsx"
import { getDateRange, getMonthStart } from "./calendar-grid.pure.ts"
import { isDateInRange } from "./calendar-grid.pure.predicate.ts"
import type { DateRange } from "./date.schema.ts"

const getLocalToday = () => {
  const now = new Date()
  return [
    String(now.getFullYear()).padStart(4, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-")
}

export const RangeCalendarReact = ({
  value,
  defaultValue = null,
  onValueChange,
  onAnchorChange,
  month,
  defaultMonth,
  onMonthChange,
  today,
  disabled = false,
  readOnly = false,
  ...rest
}: {
  readonly value?: DateRange | null | undefined
  readonly defaultValue?: DateRange | null | undefined
  readonly onValueChange?: ((value: DateRange) => void) | undefined
  readonly onAnchorChange?: ((anchor: string | null) => void) | undefined
  readonly month?: string | undefined
  readonly defaultMonth?: string | undefined
  readonly onMonthChange?: ((month: string) => void) | undefined
  readonly today?: string | undefined
  readonly min?: string | undefined
  readonly max?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly readOnly?: boolean | undefined
  readonly className?: string | undefined
}) => {
  const [localToday] = useState(getLocalToday)
  const day = today ?? localToday
  const [innerValue, setInnerValue] = useState(defaultValue)
  const selected = Match.value(value).pipe(
    Match.when(undefined, () => innerValue),
    Match.orElse((controlled) => controlled)
  )
  const [innerMonth, setInnerMonth] = useState(() => getMonthStart({ date: defaultMonth ?? selected?.start ?? day }))
  const [rawDraft, setDraft] = useState<{ readonly anchor: string; readonly target: string } | null>(null)
  const draft = Match.value(disabled || readOnly).pipe(
    Match.when(true, () => null),
    Match.orElse(() => rawDraft)
  )
  const shown = Match.value(draft).pipe(
    Match.when(null, () => selected),
    Match.orElse(({ anchor, target }) => getDateRange({ anchor, date: target }))
  )
  const clearDraft = () =>
    Match.value(rawDraft).pipe(
      Match.when(null, () => undefined),
      Match.orElse(() => {
        setDraft(null)
        onAnchorChange?.(null)
      })
    )
  return (
    <CalendarGridReact
      {...rest}
      disabled={disabled}
      readOnly={readOnly}
      multiselectable
      month={month ?? innerMonth}
      today={day}
      preferred={draft?.anchor ?? selected?.start ?? null}
      onMonthChange={(next) => {
        setInnerMonth(next)
        onMonthChange?.(next)
      }}
      getDayState={(date) => ({
        selected: isDateInRange({ date, range: selected }),
        cellSelected: isDateInRange({ date, range: selected }),
        rangeStart: shown !== null && date === shown.start,
        rangeEnd: shown !== null && date === shown.end,
        inRange: isDateInRange({ date, range: shown })
      })}
      onDayPress={(date) =>
        Match.value(draft).pipe(
          Match.when(null, () => {
            setDraft({ anchor: date, target: date })
            onAnchorChange?.(date)
          }),
          Match.orElse(({ anchor }) => {
            const range = getDateRange({ anchor, date })
            setDraft(null)
            setInnerValue(range)
            onAnchorChange?.(null)
            onValueChange?.(range)
          })
        )
      }
      onDayPreview={(date) =>
        Match.value(draft).pipe(
          Match.when(
            (current) => current !== null && current.target !== date,
            (current) => setDraft({ anchor: current?.anchor ?? date, target: date })
          ),
          Match.orElse(() => undefined)
        )
      }
      onEscape={clearDraft}
    />
  )
}
