import { assert, describe, it } from "@effect/vitest"
import { getCalendarMonth, getDateSegments } from "./date.pure.ts"

describe("date", () => {
  it("lays a month out in whole weeks starting on Sunday for en-US", () => {
    // Arrange
    const month = "2026-11"
    // Act
    const grid = getCalendarMonth({ month, value: "2026-11-18", today: "2026-11-12" })
    // Assert
    assert.strictEqual(grid.title, "November 2026")
    assert.strictEqual(grid.weekdays[0], "Sun")
    assert.strictEqual(grid.weeks.length, 5)
    assert.strictEqual(grid.weeks[0]?.[0]?.iso, "2026-11-01")
    assert.strictEqual(grid.weeks[4]?.[6]?.iso, "2026-12-05")
    assert.isTrue(grid.weeks[4]?.[6]?.outside)
    assert.isTrue(grid.weeks[2]?.[3]?.selected)
    assert.isTrue(grid.weeks[1]?.[4]?.today)
  })

  it("starts on Monday elsewhere and marks a range", () => {
    // Arrange
    const range = { start: "2026-11-10", end: "2026-11-13" }
    // Act
    const grid = getCalendarMonth({ month: "2026-11", range, locale: "en-GB" })
    const days = grid.weeks.flat()
    // Assert
    assert.strictEqual(grid.weekdays[0], "Mon")
    assert.strictEqual(days[0]?.iso, "2026-10-26")
    assert.deepStrictEqual(
      days.filter((day) => day.inRange || day.rangeStart || day.rangeEnd).map((day) => day.label),
      ["10", "11", "12", "13"]
    )
  })

  it("orders date segments by locale", () => {
    // Arrange
    const value = "2026-11-29"
    // Act
    const us = getDateSegments({ value })
    const gb = getDateSegments({ value: null, locale: "en-GB" })
    // Assert
    assert.deepStrictEqual(
      us.map((segment) => segment.text),
      ["11", "29", "2026"]
    )
    assert.deepStrictEqual(
      gb.map((segment) => [segment.text, segment.placeholder]),
      [
        ["dd", true],
        ["mm", true],
        ["yyyy", true]
      ]
    )
  })
})
