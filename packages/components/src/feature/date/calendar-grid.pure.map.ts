import { Array, DateTime, Match, Option } from "effect"
import type {
  CalendarMove,
  DatePart,
  MapDateTextToIsoDateInput,
  MapIsoDateToDateTextInput,
  MapKeyToCalendarMoveInput,
  ParsedDateText
} from "./calendar-grid.schema.ts"

const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/
const numericDate = /^(\d{1,4})\s*([/.-])\s*(\d{1,4})\s*\2\s*(\d{1,4})(\.)?$/

const sizeOf: Record<DatePart, number> = { year: 4, month: 2, day: 2 }

const mapPartsToParsedDate = ({
  year,
  month,
  day
}: {
  readonly year: number
  readonly month: number
  readonly day: number
}): ParsedDateText =>
  DateTime.make({ year, month, day }).pipe(
    Option.filter((date) => {
      const parts = DateTime.toPartsUtc(date)
      return parts.year === year && parts.month === month && parts.day === day
    }),
    Option.match({
      onNone: (): ParsedDateText => ({ _tag: "Invalid" }),
      onSome: (date): ParsedDateText => ({ _tag: "Valid", value: DateTime.formatIsoDateUtc(date) })
    })
  )

export const mapKeyToCalendarMove = ({ key, shift, rtl }: MapKeyToCalendarMoveInput): CalendarMove | null =>
  Match.value({ key, shift }).pipe(
    Match.when({ key: "PageUp", shift: true }, (): CalendarMove => "previousYear"),
    Match.when({ key: "PageUp" }, (): CalendarMove => "previousMonth"),
    Match.when({ key: "PageDown", shift: true }, (): CalendarMove => "nextYear"),
    Match.when({ key: "PageDown" }, (): CalendarMove => "nextMonth"),
    Match.when({ shift: true }, () => null),
    Match.when({ key: "ArrowLeft" }, (): CalendarMove => (rtl && "nextDay") || "previousDay"),
    Match.when({ key: "ArrowRight" }, (): CalendarMove => (rtl && "previousDay") || "nextDay"),
    Match.when({ key: "ArrowUp" }, (): CalendarMove => "previousWeek"),
    Match.when({ key: "ArrowDown" }, (): CalendarMove => "nextWeek"),
    Match.when({ key: "Home" }, (): CalendarMove => "startOfWeek"),
    Match.when({ key: "End" }, (): CalendarMove => "endOfWeek"),
    Match.orElse(() => null)
  )

export const mapIsoDateToDateText = ({ value, format }: MapIsoDateToDateTextInput) =>
  Match.value(value).pipe(
    Match.when(null, () => ""),
    Match.orElse((iso) => {
      const [year = "", month = "", day = ""] = iso.split("-")
      const parts: Record<DatePart, string> = { year, month, day }
      return format.order.map((part) => parts[part]).join(format.separator)
    })
  )

export const mapDateTextToIsoDate = ({ text, format }: MapDateTextToIsoDateInput): ParsedDateText => {
  const trimmed = text.trim()
  const iso = isoDate.exec(trimmed)
  const numeric = numericDate.exec(trimmed)
  return Match.value({ trimmed, iso, numeric }).pipe(
    Match.when({ trimmed: "" }, (): ParsedDateText => ({ _tag: "Empty" })),
    Match.when(
      ({ iso }) => iso !== null,
      () => mapPartsToParsedDate({ year: Number(iso?.[1]), month: Number(iso?.[2]), day: Number(iso?.[3]) })
    ),
    Match.when(
      ({ numeric }) => numeric === null || (numeric[5] !== undefined && numeric[2] !== "."),
      (): ParsedDateText => ({ _tag: "Invalid" })
    ),
    Match.orElse(() => {
      const tokens = [numeric?.[1] ?? "", numeric?.[3] ?? "", numeric?.[4] ?? ""]
      const by = Array.reduce(
        format.order,
        { year: "", month: "", day: "" } as Record<DatePart, string>,
        (acc, part, index) => ({ ...acc, [part]: tokens[index] ?? "" })
      )
      return Match.value(
        by.year.length === sizeOf.year && by.month.length <= sizeOf.month && by.day.length <= sizeOf.day
      ).pipe(
        Match.when(true, () =>
          mapPartsToParsedDate({ year: Number(by.year), month: Number(by.month), day: Number(by.day) })
        ),
        Match.orElse((): ParsedDateText => ({ _tag: "Invalid" }))
      )
    })
  )
}
