import { Array, DateTime, Match, Option } from "effect"
import { isDateOutOfRange, isSameMonth } from "./calendar-grid.pure.predicate.ts"
import type {
  CalendarMove,
  DateFormat,
  DatePart,
  GetCalendarMoveTargetInput,
  GetCalendarTabStopInput,
  GetDateFormatInput,
  GetDateRangeInput,
  GetMonthStartInput,
  GetShiftedMonthInput
} from "./calendar-grid.schema.ts"

const formatControls = /[؜‎‏‪-‮⁦-⁩]/g

const patternOf: Record<DatePart, string> = { year: "yyyy", month: "mm", day: "dd" }

const steps: Record<Exclude<CalendarMove, "startOfWeek" | "endOfWeek">, Partial<DateTime.DateTime.PartsForMath>> = {
  previousDay: { days: -1 },
  nextDay: { days: 1 },
  previousWeek: { weeks: -1 },
  nextWeek: { weeks: 1 },
  previousMonth: { months: -1 },
  nextMonth: { months: 1 },
  previousYear: { years: -1 },
  nextYear: { years: 1 }
}

const getWeekStart = ({ locale }: { readonly locale: string | undefined }) =>
  Match.value(locale === undefined || locale === "en-US").pipe(
    Match.when(true, () => 0 as const),
    Match.orElse(() => 1 as const)
  )

const getClampedDate = ({
  date,
  min,
  max
}: {
  readonly date: string
  readonly min: string | undefined
  readonly max: string | undefined
}) => {
  const lower = Match.value(min !== undefined && date < min).pipe(
    Match.when(true, () => min ?? date),
    Match.orElse(() => date)
  )
  return Match.value(max !== undefined && lower > max).pipe(
    Match.when(true, () => max ?? lower),
    Match.orElse(() => lower)
  )
}

export const getMonthStart = ({ date }: GetMonthStartInput) => `${date.slice(0, 7)}-01`

export const getShiftedMonth = ({ month, months }: GetShiftedMonthInput) =>
  DateTime.formatIsoDateUtc(DateTime.add(DateTime.makeUnsafe(getMonthStart({ date: month })), { months }))

export const getCalendarMoveTarget = ({ date, move, locale, min, max }: GetCalendarMoveTargetInput) => {
  const day = DateTime.makeUnsafe(date)
  const weekStartsOn = getWeekStart({ locale })
  const raw = DateTime.formatIsoDateUtc(
    Match.value(move).pipe(
      Match.when("startOfWeek", () => DateTime.startOf(day, "week", { weekStartsOn })),
      Match.when("endOfWeek", () => DateTime.removeTime(DateTime.endOf(day, "week", { weekStartsOn }))),
      Match.orElse((step) => DateTime.add(day, steps[step]))
    )
  )
  const clamped = getClampedDate({ date: raw, min, max })
  return Match.value(isDateOutOfRange({ date: clamped, min, max })).pipe(
    Match.when(true, () => date),
    Match.orElse(() => clamped)
  )
}

export const getCalendarTabStop = ({ month, candidates, min, max }: GetCalendarTabStopInput) => {
  const inMonth = Array.findFirst(
    candidates,
    (candidate): candidate is string =>
      candidate !== null && isSameMonth({ date: candidate, month }) && !isDateOutOfRange({ date: candidate, min, max })
  )
  const fallback = getClampedDate({ date: getMonthStart({ date: month }), min, max })
  return Option.getOrElse(inMonth, () => fallback)
}

export const getDateRange = ({ anchor, date }: GetDateRangeInput) =>
  Match.value(anchor <= date).pipe(
    Match.when(true, () => ({ start: anchor, end: date })),
    Match.orElse(() => ({ start: date, end: anchor }))
  )

export const getDateFormat = ({ locale }: GetDateFormatInput): DateFormat => {
  const formatter = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
    calendar: "gregory"
  })
  const parts = formatter.formatToParts(DateTime.toDateUtc(DateTime.makeUnsafe("2026-11-26")))
  const order = Array.flatMap(parts, (part) =>
    Match.value(part.type).pipe(
      Match.when(
        (type): type is DatePart => type === "year" || type === "month" || type === "day",
        (type) => [type]
      ),
      Match.orElse(() => [])
    )
  )
  const separator = Array.findFirst(parts, (part) => part.type === "literal").pipe(
    Option.map((part) => part.value.replace(formatControls, "").trim()),
    Option.filter((value) => value !== ""),
    Option.getOrElse(() => "/")
  )
  return { order, separator, pattern: order.map((part) => patternOf[part]).join(separator) }
}
