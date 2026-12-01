import { assert, describe, it } from "@effect/vitest"
import { mapDateTextToIsoDate, mapIsoDateToDateText, mapKeyToCalendarMove } from "./calendar-grid.pure.map.ts"

const us = { order: ["month", "day", "year"] as const, separator: "/", pattern: "mm/dd/yyyy" }

describe("calendar grid mappers", () => {
  it("maps an arrow key to a day move", () => {
    // Arrange
    const key = "ArrowRight"
    // Act
    const move = mapKeyToCalendarMove({ key, shift: false, rtl: false })
    // Assert
    assert.strictEqual(move, "nextDay")
  })

  it("swaps the arrow keys right to left", () => {
    // Arrange
    const key = "ArrowRight"
    // Act
    const move = mapKeyToCalendarMove({ key, shift: false, rtl: true })
    // Assert
    assert.strictEqual(move, "previousDay")
  })

  it("maps shift and page down to the next year", () => {
    // Arrange
    const key = "PageDown"
    // Act
    const move = mapKeyToCalendarMove({ key, shift: true, rtl: false })
    // Assert
    assert.strictEqual(move, "nextYear")
  })

  it("ignores a shifted arrow key", () => {
    // Arrange
    const key = "ArrowDown"
    // Act
    const move = mapKeyToCalendarMove({ key, shift: true, rtl: false })
    // Assert
    assert.isNull(move)
  })

  it("formats an ISO date in the locale's order", () => {
    // Arrange
    const value = "2026-11-20"
    // Act
    const text = mapIsoDateToDateText({ value, format: us })
    // Assert
    assert.strictEqual(text, "11/20/2026")
  })

  it("formats no date as empty text", () => {
    // Arrange
    const value = null
    // Act
    const text = mapIsoDateToDateText({ value, format: us })
    // Assert
    assert.strictEqual(text, "")
  })

  it("parses a typed date in the locale's order", () => {
    // Arrange
    const text = "11/20/2026"
    // Act
    const parsed = mapDateTextToIsoDate({ text, format: us })
    // Assert
    assert.deepStrictEqual(parsed, { _tag: "Valid", value: "2026-11-20" })
  })

  it("parses an ISO date", () => {
    // Arrange
    const text = "2026-11-20"
    // Act
    const parsed = mapDateTextToIsoDate({ text, format: us })
    // Assert
    assert.deepStrictEqual(parsed, { _tag: "Valid", value: "2026-11-20" })
  })

  it("rejects a date that does not exist", () => {
    // Arrange
    const text = "02/30/2026"
    // Act
    const parsed = mapDateTextToIsoDate({ text, format: us })
    // Assert
    assert.deepStrictEqual(parsed, { _tag: "Invalid" })
  })

  it("reads blank text as empty", () => {
    // Arrange
    const text = "  "
    // Act
    const parsed = mapDateTextToIsoDate({ text, format: us })
    // Assert
    assert.deepStrictEqual(parsed, { _tag: "Empty" })
  })
})
