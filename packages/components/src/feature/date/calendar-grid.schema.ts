import { Schema } from "effect"
import { DateRangeSchema } from "./date.schema.ts"

export const CalendarMoveSchema = Schema.Literals([
  "previousDay",
  "nextDay",
  "previousWeek",
  "nextWeek",
  "startOfWeek",
  "endOfWeek",
  "previousMonth",
  "nextMonth",
  "previousYear",
  "nextYear"
])
export type CalendarMove = typeof CalendarMoveSchema.Type

export const DatePartSchema = Schema.Literals(["year", "month", "day"])
export type DatePart = typeof DatePartSchema.Type

export const DateFormatSchema = Schema.Struct({
  order: Schema.Array(DatePartSchema),
  separator: Schema.String,
  pattern: Schema.String
})
export type DateFormat = typeof DateFormatSchema.Type

export const MapKeyToCalendarMoveInputSchema = Schema.Struct({
  key: Schema.String,
  shift: Schema.Boolean,
  rtl: Schema.Boolean
})
export type MapKeyToCalendarMoveInput = typeof MapKeyToCalendarMoveInputSchema.Type

export const GetCalendarMoveTargetInputSchema = Schema.Struct({
  date: Schema.String,
  move: CalendarMoveSchema,
  locale: Schema.optional(Schema.String),
  min: Schema.optional(Schema.String),
  max: Schema.optional(Schema.String)
})
export type GetCalendarMoveTargetInput = typeof GetCalendarMoveTargetInputSchema.Type

export const GetMonthStartInputSchema = Schema.Struct({ date: Schema.String })
export type GetMonthStartInput = typeof GetMonthStartInputSchema.Type

export const GetShiftedMonthInputSchema = Schema.Struct({ month: Schema.String, months: Schema.Number })
export type GetShiftedMonthInput = typeof GetShiftedMonthInputSchema.Type

export const GetCalendarTabStopInputSchema = Schema.Struct({
  month: Schema.String,
  candidates: Schema.Array(Schema.NullOr(Schema.String)),
  min: Schema.optional(Schema.String),
  max: Schema.optional(Schema.String)
})
export type GetCalendarTabStopInput = typeof GetCalendarTabStopInputSchema.Type

export const GetDateRangeInputSchema = Schema.Struct({ anchor: Schema.String, date: Schema.String })
export type GetDateRangeInput = typeof GetDateRangeInputSchema.Type

export const IsDateOutOfRangeInputSchema = Schema.Struct({
  date: Schema.String,
  min: Schema.optional(Schema.String),
  max: Schema.optional(Schema.String)
})
export type IsDateOutOfRangeInput = typeof IsDateOutOfRangeInputSchema.Type

export const IsDateInRangeInputSchema = Schema.Struct({
  date: Schema.String,
  range: Schema.NullOr(DateRangeSchema)
})
export type IsDateInRangeInput = typeof IsDateInRangeInputSchema.Type

export const IsSameMonthInputSchema = Schema.Struct({ date: Schema.String, month: Schema.String })
export type IsSameMonthInput = typeof IsSameMonthInputSchema.Type

export const GetDateFormatInputSchema = Schema.Struct({ locale: Schema.optional(Schema.String) })
export type GetDateFormatInput = typeof GetDateFormatInputSchema.Type

export const MapIsoDateToDateTextInputSchema = Schema.Struct({
  value: Schema.NullOr(Schema.String),
  format: DateFormatSchema
})
export type MapIsoDateToDateTextInput = typeof MapIsoDateToDateTextInputSchema.Type

export const MapDateTextToIsoDateInputSchema = Schema.Struct({
  text: Schema.String,
  format: DateFormatSchema
})
export type MapDateTextToIsoDateInput = typeof MapDateTextToIsoDateInputSchema.Type

export const ParsedDateTextSchema = Schema.TaggedUnion({
  Empty: {},
  Valid: { value: Schema.String },
  Invalid: {}
})
export type ParsedDateText = typeof ParsedDateTextSchema.Type
