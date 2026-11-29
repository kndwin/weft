import { Array, Match } from "effect"
import type {
  CalendarDay,
  CalendarMonth,
  DateSegment,
  GetCalendarMonthInput,
  GetDateSegmentsInput
} from "./date.schema.ts"

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
]

const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

const isUs = (locale: string | undefined) => locale === undefined || locale === "en-US"

const pad = (value: number, size: number) => String(value).padStart(size, "0")

const isLeap = (year: number) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0

const daysIn = (year: number, month: number) =>
  Match.value(month).pipe(
    Match.when(2, () =>
      Match.value(isLeap(year)).pipe(
        Match.when(true, () => 29),
        Match.orElse(() => 28)
      )
    ),
    Match.whenOr(4, 6, 9, 11, () => 30),
    Match.orElse(() => 31)
  )

const weekdayOf = (year: number, month: number, day: number) => {
  const offsets = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4]
  const y = Match.value(month < 3).pipe(
    Match.when(true, () => year - 1),
    Match.orElse(() => year)
  )
  return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + (offsets[month - 1] ?? 0) + day) % 7
}

const shift = (year: number, month: number, by: number) => {
  const index = year * 12 + (month - 1) + by
  return { year: Math.floor(index / 12), month: (index % 12) + 1 }
}

const isoOf = (year: number, month: number, day: number) => `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`

export const getCalendarMonth = ({ month, value, range, today, locale }: GetCalendarMonthInput): CalendarMonth => {
  const [yearText = "1970", monthText = "1"] = month.split("-")
  const year = Number(yearText)
  const current = Number(monthText)
  const weekStart = Match.value(isUs(locale)).pipe(
    Match.when(true, () => 0),
    Match.orElse(() => 1)
  )
  const lead = (weekdayOf(year, current, 1) - weekStart + 7) % 7
  const previous = shift(year, current, -1)
  const next = shift(year, current, 1)
  const length = daysIn(year, current)
  const count = Math.ceil((lead + length) / 7) * 7
  const days = Array.makeBy(count, (index): CalendarDay => {
    const offset = index - lead + 1
    const place = Match.value(offset).pipe(
      Match.when(
        (n) => n < 1,
        (n) => ({ ...previous, day: daysIn(previous.year, previous.month) + n })
      ),
      Match.when(
        (n) => n > length,
        (n) => ({ ...next, day: n - length })
      ),
      Match.orElse((n) => ({ year, month: current, day: n }))
    )
    const iso = isoOf(place.year, place.month, place.day)
    const start = range?.start ?? ""
    const end = range?.end ?? ""
    const ranged = range !== undefined && range !== null
    return {
      iso,
      label: String(place.day),
      outside: place.month !== current,
      today: iso === today,
      selected: iso === value,
      inRange: ranged && iso > start && iso < end,
      rangeStart: ranged && iso === start,
      rangeEnd: ranged && iso === end
    }
  })
  return {
    title: `${monthNames[current - 1] ?? ""} ${year}`,
    weekdays: Array.makeBy(7, (index) => weekdayNames[(index + weekStart) % 7] ?? ""),
    weeks: Array.chunksOf(days, 7)
  }
}

export const getDateSegments = ({ value, locale }: GetDateSegmentsInput): ReadonlyArray<DateSegment> => {
  const [year = "", month = "", day = ""] = (value ?? "").split("-")
  const filled = value !== undefined && value !== null
  const segment = (kind: DateSegment["kind"], text: string, blank: string): DateSegment =>
    Match.value(filled).pipe(
      Match.when(true, () => ({ kind, text, placeholder: false })),
      Match.orElse(() => ({ kind, text: blank, placeholder: true }))
    )
  const days = segment("day", day, "dd")
  const months = segment("month", month, "mm")
  const years = segment("year", year, "yyyy")
  return Match.value(isUs(locale)).pipe(
    Match.when(true, () => [months, days, years]),
    Match.orElse(() => [days, months, years])
  )
}
