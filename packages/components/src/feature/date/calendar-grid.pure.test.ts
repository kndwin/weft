import { assert, describe, it } from "@effect/vitest"
import {
  getCalendarMoveTarget,
  getCalendarTabStop,
  getDateFormat,
  getDateRange,
  getMonthStart,
  getShiftedMonth
} from "./calendar-grid.pure.ts"

describe("calendar grid", () => {
  it("moves one day forward across a month end", () => {
    // Arrange
    const date = "2026-11-30"
    // Act
    const target = getCalendarMoveTarget({ date, move: "nextDay" })
    // Assert
    assert.strictEqual(target, "2026-12-01")
  })

  it("moves to the start of a Sunday week for en-US", () => {
    // Arrange
    const date = "2026-11-12"
    // Act
    const target = getCalendarMoveTarget({ date, move: "startOfWeek", locale: "en-US" })
    // Assert
    assert.strictEqual(target, "2026-11-08")
  })

  it("moves to the end of a Monday week elsewhere", () => {
    // Arrange
    const date = "2026-11-12"
    // Act
    const target = getCalendarMoveTarget({ date, move: "endOfWeek", locale: "en-GB" })
    // Assert
    assert.strictEqual(target, "2026-11-15")
  })

  it("clamps a move to the maximum", () => {
    // Arrange
    const date = "2026-11-12"
    // Act
    const target = getCalendarMoveTarget({ date, move: "nextMonth", max: "2026-11-20" })
    // Assert
    assert.strictEqual(target, "2026-11-20")
  })

  it("stays put when the range is empty", () => {
    // Arrange
    const date = "2026-11-12"
    // Act
    const target = getCalendarMoveTarget({ date, move: "nextDay", min: "2026-11-20", max: "2026-11-10" })
    // Assert
    assert.strictEqual(target, "2026-11-12")
  })

  it("gets the first day of a month", () => {
    // Arrange
    const date = "2026-11-12"
    // Act
    const start = getMonthStart({ date })
    // Assert
    assert.strictEqual(start, "2026-11-01")
  })

  it("shifts a month across a year", () => {
    // Arrange
    const month = "2026-12-15"
    // Act
    const next = getShiftedMonth({ month, months: 1 })
    // Assert
    assert.strictEqual(next, "2027-01-01")
  })

  it("puts the tab stop on the first candidate shown in the month", () => {
    // Arrange
    const candidates = [null, "2026-12-03", "2026-11-29"]
    // Act
    const stop = getCalendarTabStop({ month: "2026-11-01", candidates })
    // Assert
    assert.strictEqual(stop, "2026-11-29")
  })

  it("falls back to the first day in range", () => {
    // Arrange
    const candidates = [null]
    // Act
    const stop = getCalendarTabStop({ month: "2026-11-01", candidates, min: "2026-11-05" })
    // Assert
    assert.strictEqual(stop, "2026-11-05")
  })

  it("orders a range picked backwards", () => {
    // Arrange
    const anchor = "2026-11-21"
    // Act
    const range = getDateRange({ anchor, date: "2026-11-16" })
    // Assert
    assert.deepStrictEqual(range, { start: "2026-11-16", end: "2026-11-21" })
  })

  it("reads the en-US date format", () => {
    // Arrange
    const locale = "en-US"
    // Act
    const format = getDateFormat({ locale })
    // Assert
    assert.deepStrictEqual(format, { order: ["month", "day", "year"], separator: "/", pattern: "mm/dd/yyyy" })
  })

  it("reads the de-DE date format", () => {
    // Arrange
    const locale = "de-DE"
    // Act
    const format = getDateFormat({ locale })
    // Assert
    assert.strictEqual(format.pattern, "dd.mm.yyyy")
  })
})
