import { assert, describe, it } from "@effect/vitest"
import { isDateInRange, isDateOutOfRange, isSameMonth } from "./calendar-grid.pure.predicate.ts"

describe("calendar grid predicates", () => {
  it("finds a date before the minimum out of range", () => {
    // Arrange
    const date = "2026-11-01"
    // Act
    const out = isDateOutOfRange({ date, min: "2026-11-05" })
    // Assert
    assert.isTrue(out)
  })

  it("keeps a date with no bounds in range", () => {
    // Arrange
    const date = "2026-11-01"
    // Act
    const out = isDateOutOfRange({ date })
    // Assert
    assert.isFalse(out)
  })

  it("counts a range's ends as in it", () => {
    // Arrange
    const range = { start: "2026-11-10", end: "2026-11-13" }
    // Act
    const inside = isDateInRange({ date: "2026-11-13", range })
    // Assert
    assert.isTrue(inside)
  })

  it("finds no date in no range", () => {
    // Arrange
    const range = null
    // Act
    const inside = isDateInRange({ date: "2026-11-13", range })
    // Assert
    assert.isFalse(inside)
  })

  it("compares months", () => {
    // Arrange
    const date = "2026-11-30"
    // Act
    const same = isSameMonth({ date, month: "2026-11-01" })
    // Assert
    assert.isTrue(same)
  })
})
