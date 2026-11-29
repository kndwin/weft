import { assert, describe, it } from "@effect/vitest"
import { getGridRows } from "./grid.pure.ts"

describe("grid", () => {
  it("fills rows up to the column count, counting spans", () => {
    // Arrange
    const items = [{ label: "Wide", span: "2" as const }, "One", "Two", "Three"]
    // Act
    const rows = getGridRows({ items, columns: "3", auto: 3 })
    // Assert
    assert.deepStrictEqual(
      rows.map((row) => [row.cells.map((cell) => cell.label), row.rest.length]),
      [
        [["Wide", "One"], 0],
        [["Two", "Three"], 1]
      ]
    )
  })

  it("makes a full span take the whole row", () => {
    // Arrange
    const items = ["One", { label: "All", span: "full" as const }]
    // Act
    const rows = getGridRows({ items, columns: "auto", auto: 2 })
    // Assert
    assert.deepStrictEqual(
      rows.map((row) => row.cells.map((cell) => cell.span)),
      [[1], [2]]
    )
  })
})
