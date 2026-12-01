import type { IsDateInRangeInput, IsDateOutOfRangeInput, IsSameMonthInput } from "./calendar-grid.schema.ts"

export const isDateOutOfRange = ({ date, min, max }: IsDateOutOfRangeInput) =>
  (min !== undefined && date < min) || (max !== undefined && date > max)

export const isDateInRange = ({ date, range }: IsDateInRangeInput) =>
  range !== null && date >= range.start && date <= range.end

export const isSameMonth = ({ date, month }: IsSameMonthInput) => date.slice(0, 7) === month.slice(0, 7)
