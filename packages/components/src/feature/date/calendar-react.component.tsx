import * as ReactStyle from "@weft/engine-html-css/react-style"
import { DateTime, Match } from "effect"
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { getCalendarMoveTarget, getCalendarTabStop, getMonthStart, getShiftedMonth } from "./calendar-grid.pure.ts"
import { mapKeyToCalendarMove } from "./calendar-grid.pure.map.ts"
import { isDateOutOfRange, isSameMonth } from "./calendar-grid.pure.predicate.ts"
import { CalendarWebRecipe } from "./calendar.component.recipe.web.ts"
import { getCalendarMonth } from "./date.pure.ts"

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

const trueOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => "true" as const),
    Match.orElse(() => undefined)
  )

const formatterOf = (locale: string | undefined, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC", calendar: "gregory" })

const dateOf = (iso: string) => DateTime.toDateUtc(DateTime.makeUnsafe(iso))

const getLocalToday = () => {
  const now = new Date()
  return [
    String(now.getFullYear()).padStart(4, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-")
}

const noDayState = { selected: false, cellSelected: false, rangeStart: false, rangeEnd: false, inRange: false }

const Root = ReactStyle.make(CalendarWebRecipe)("div")
const Header = ReactStyle.make(CalendarWebRecipe, { slot: "header" })("div")
const Nav = ReactStyle.make(CalendarWebRecipe, { slot: "nav" })("button")
const Heading = ReactStyle.make(CalendarWebRecipe, { slot: "heading" })("h2")
const Grid = ReactStyle.make(CalendarWebRecipe, { slot: "grid" })("table")
const Weekday = ReactStyle.make(CalendarWebRecipe, { slot: "weekday" })("th")
const Cell = ReactStyle.make(CalendarWebRecipe, { slot: "cell" })("td")
const Day = ReactStyle.make(CalendarWebRecipe, { slot: "day" })("button")

export const CalendarGridReact = ({
  month,
  onMonthChange,
  today,
  preferred,
  min,
  max,
  locale,
  disabled = false,
  readOnly = false,
  multiselectable = false,
  getDayState,
  onDayPress,
  onDayPreview,
  onEscape
}: {
  readonly month: string
  readonly onMonthChange: (month: string) => void
  readonly today: string
  readonly preferred: string | null
  readonly min?: string | undefined
  readonly max?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly readOnly?: boolean | undefined
  readonly multiselectable?: boolean | undefined
  readonly getDayState: (date: string) => typeof noDayState
  readonly onDayPress: (date: string) => void
  readonly onDayPreview?: ((date: string) => void) | undefined
  readonly onEscape?: (() => void) | undefined
}) => {
  const headingId = useId()
  const [focusedDate, setFocusedDate] = useState<string | null>(null)
  const [hasFocus, setHasFocus] = useState(false)
  const pending = useRef<string | null>(null)
  const days = useRef(new Map<string, HTMLButtonElement>())
  const monthStart = getMonthStart({ date: month })
  const grid = getCalendarMonth({ month: monthStart.slice(0, 7), today, locale })
  const formats = useMemo(
    () => ({
      title: formatterOf(locale, { month: "long", year: "numeric" }),
      short: formatterOf(locale, { weekday: "short" }),
      long: formatterOf(locale, { weekday: "long" }),
      full: formatterOf(locale, { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    }),
    [locale]
  )
  const tabStop = getCalendarTabStop({ month: monthStart, candidates: [focusedDate, preferred, today], min, max })
  const previousDisabled = disabled || (min !== undefined && monthStart <= min)
  const nextDisabled = disabled || (max !== undefined && getShiftedMonth({ month: monthStart, months: 1 }) > max)

  useEffect(() => {
    const target = pending.current
    const button = Match.value(target).pipe(
      Match.when(null, () => undefined),
      Match.orElse((date) => days.current.get(date))
    )
    Match.value({ target, button }).pipe(
      Match.when(
        (found) =>
          found.target !== null && found.button !== undefined && isSameMonth({ date: found.target, month: monthStart }),
        (found) => {
          pending.current = null
          setFocusedDate(found.target)
          found.button?.focus()
        }
      ),
      Match.orElse(() => undefined)
    )
  }, [monthStart])

  const onKeyDown = (date: string, event: KeyboardEvent<HTMLButtonElement>) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const move = mapKeyToCalendarMove({ key: event.key, shift: event.shiftKey, rtl })
    const modified = disabled || event.altKey || event.ctrlKey || event.metaKey
    Match.value({ modified, key: event.key, move }).pipe(
      Match.when({ modified: true }, () => undefined),
      Match.when({ key: "Escape" }, () => onEscape?.()),
      Match.when(
        (pressed) => pressed.move === null,
        () => undefined
      ),
      Match.orElse((pressed) => {
        event.preventDefault()
        const target = getCalendarMoveTarget({ date, move: pressed.move ?? "nextDay", locale, min, max })
        Match.value(target).pipe(
          Match.when(date, () => undefined),
          Match.when(
            (next) => isSameMonth({ date: next, month: monthStart }),
            (next) => {
              setFocusedDate(next)
              days.current.get(next)?.focus()
            }
          ),
          Match.orElse((next) => {
            pending.current = next
            onMonthChange(getMonthStart({ date: next }))
          })
        )
      })
    )
  }

  const state = { "data-disabled": flagOf(disabled), "data-readonly": flagOf(readOnly) }

  return (
    <Root tabIndex={-1} {...state}>
      <Header>
        <Nav
          type="button"
          aria-label="Previous month"
          disabled={previousDisabled}
          data-disabled={flagOf(previousDisabled)}
          onClick={() => {
            pending.current = null
            onMonthChange(getShiftedMonth({ month: monthStart, months: -1 }))
          }}
        >
          ‹
        </Nav>
        <Heading id={headingId} aria-live="polite" {...state}>
          {formats.title.format(dateOf(monthStart))}
        </Heading>
        <Nav
          type="button"
          aria-label="Next month"
          disabled={nextDisabled}
          data-disabled={flagOf(nextDisabled)}
          onClick={() => {
            pending.current = null
            onMonthChange(getShiftedMonth({ month: monthStart, months: 1 }))
          }}
        >
          ›
        </Nav>
      </Header>
      <Grid
        role="grid"
        aria-labelledby={headingId}
        aria-disabled={trueOf(disabled)}
        aria-readonly={trueOf(readOnly)}
        aria-multiselectable={trueOf(multiselectable)}
        {...state}
      >
        <thead>
          <tr>
            {(grid.weeks[0] ?? []).map((day) => (
              <Weekday key={day.iso} scope="col" abbr={formats.long.format(dateOf(day.iso))}>
                {formats.short.format(dateOf(day.iso))}
              </Weekday>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.weeks.map((week) => (
            <tr key={week[0]?.iso}>
              {week.map((day) => {
                const dayState = getDayState(day.iso)
                const dayDisabled = disabled || isDateOutOfRange({ date: day.iso, min, max })
                const isTabStop = !dayDisabled && day.iso === tabStop
                return (
                  <Cell key={day.iso} role="gridcell" aria-selected={dayState.cellSelected}>
                    <Day
                      ref={(node) => {
                        Match.value(node).pipe(
                          Match.when(null, () => undefined),
                          Match.orElse((button) => days.current.set(day.iso, button))
                        )
                        return () => {
                          days.current.delete(day.iso)
                        }
                      }}
                      type="button"
                      tabIndex={Match.value(isTabStop).pipe(
                        Match.when(true, () => 0),
                        Match.orElse(() => -1)
                      )}
                      disabled={dayDisabled}
                      aria-label={formats.full.format(dateOf(day.iso))}
                      aria-current={Match.value(day.today).pipe(
                        Match.when(true, () => "date" as const),
                        Match.orElse(() => undefined)
                      )}
                      data-selected={flagOf(dayState.selected)}
                      data-today={flagOf(day.today)}
                      data-outside-month={flagOf(day.outside)}
                      data-disabled={flagOf(dayDisabled)}
                      data-focused={flagOf(!dayDisabled && hasFocus && focusedDate === day.iso)}
                      data-range-start={flagOf(dayState.rangeStart)}
                      data-range-end={flagOf(dayState.rangeEnd)}
                      data-in-range={flagOf(dayState.inRange)}
                      onClick={() =>
                        Match.value(readOnly).pipe(
                          Match.when(true, () => undefined),
                          Match.orElse(() => onDayPress(day.iso))
                        )
                      }
                      onFocus={() => {
                        setFocusedDate(day.iso)
                        setHasFocus(true)
                        onDayPreview?.(day.iso)
                      }}
                      onBlur={() => setHasFocus(false)}
                      onMouseEnter={() =>
                        Match.value(dayDisabled).pipe(
                          Match.when(true, () => undefined),
                          Match.orElse(() => onDayPreview?.(day.iso))
                        )
                      }
                      onKeyDown={(event) => onKeyDown(day.iso, event)}
                    >
                      {day.label}
                    </Day>
                  </Cell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </Grid>
    </Root>
  )
}

export const CalendarReact = ({
  value,
  defaultValue = null,
  onValueChange,
  month,
  defaultMonth,
  onMonthChange,
  today,
  ...rest
}: {
  readonly value?: string | null | undefined
  readonly defaultValue?: string | null | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly month?: string | undefined
  readonly defaultMonth?: string | undefined
  readonly onMonthChange?: ((month: string) => void) | undefined
  readonly today?: string | undefined
  readonly min?: string | undefined
  readonly max?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly readOnly?: boolean | undefined
}) => {
  const [localToday] = useState(getLocalToday)
  const day = today ?? localToday
  const [innerValue, setInnerValue] = useState(defaultValue)
  const current = Match.value(value).pipe(
    Match.when(undefined, () => innerValue),
    Match.orElse((controlled) => controlled)
  )
  const [innerMonth, setInnerMonth] = useState(() => getMonthStart({ date: defaultMonth ?? current ?? day }))
  const shown = month ?? innerMonth
  return (
    <CalendarGridReact
      {...rest}
      month={shown}
      today={day}
      preferred={current}
      onMonthChange={(next) => {
        setInnerMonth(next)
        onMonthChange?.(next)
      }}
      getDayState={(date) => ({ ...noDayState, selected: date === current, cellSelected: date === current })}
      onDayPress={(date) => {
        setInnerValue(date)
        onValueChange?.(date)
      }}
    />
  )
}
