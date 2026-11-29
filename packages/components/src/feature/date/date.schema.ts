import { Schema } from "effect"

export const DateRangeSchema = Schema.Struct({ start: Schema.String, end: Schema.String })
export type DateRange = typeof DateRangeSchema.Type

export const CalendarDaySchema = Schema.Struct({
  iso: Schema.String,
  label: Schema.String,
  outside: Schema.Boolean,
  today: Schema.Boolean,
  selected: Schema.Boolean,
  inRange: Schema.Boolean,
  rangeStart: Schema.Boolean,
  rangeEnd: Schema.Boolean
})
export type CalendarDay = typeof CalendarDaySchema.Type

export const CalendarMonthSchema = Schema.Struct({
  title: Schema.String,
  weekdays: Schema.Array(Schema.String),
  weeks: Schema.Array(Schema.Array(CalendarDaySchema))
})
export type CalendarMonth = typeof CalendarMonthSchema.Type

export const GetCalendarMonthInputSchema = Schema.Struct({
  month: Schema.String,
  value: Schema.optional(Schema.NullOr(Schema.String)),
  range: Schema.optional(Schema.NullOr(DateRangeSchema)),
  today: Schema.optional(Schema.String),
  locale: Schema.optional(Schema.String)
})
export type GetCalendarMonthInput = typeof GetCalendarMonthInputSchema.Type

export const DateSegmentKindSchema = Schema.Literals(["day", "month", "year"])
export type DateSegmentKind = typeof DateSegmentKindSchema.Type

export const DateSegmentSchema = Schema.Struct({
  kind: DateSegmentKindSchema,
  text: Schema.String,
  placeholder: Schema.Boolean
})
export type DateSegment = typeof DateSegmentSchema.Type

export const GetDateSegmentsInputSchema = Schema.Struct({
  value: Schema.optional(Schema.NullOr(Schema.String)),
  locale: Schema.optional(Schema.String)
})
export type GetDateSegmentsInput = typeof GetDateSegmentsInputSchema.Type
