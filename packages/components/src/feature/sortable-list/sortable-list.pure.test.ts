import { assert, describe, it } from "@effect/vitest"
import { getSortableDropSlot, getSortableTarget } from "./sortable-list.pure.ts"

describe("sortable list", () => {
  it("moves the landing place down by one", () => {
    // Arrange
    const key = "ArrowDown"
    // Act
    const target = getSortableTarget({ key, at: 0, last: 3, orientation: "vertical", rtl: false })
    // Assert
    assert.strictEqual(target, 1)
  })

  it("stops at the last row", () => {
    // Arrange
    const key = "ArrowDown"
    // Act
    const target = getSortableTarget({ key, at: 3, last: 3, orientation: "vertical", rtl: false })
    // Assert
    assert.strictEqual(target, 3)
  })

  it("moves to the end", () => {
    // Arrange
    const key = "End"
    // Act
    const target = getSortableTarget({ key, at: 1, last: 3, orientation: "vertical", rtl: false })
    // Assert
    assert.strictEqual(target, 3)
  })

  it("swaps left and right in a right-to-left row", () => {
    // Arrange
    const key = "ArrowLeft"
    // Act
    const target = getSortableTarget({ key, at: 1, last: 3, orientation: "horizontal", rtl: true })
    // Assert
    assert.strictEqual(target, 2)
  })

  it("ignores a key across the orientation", () => {
    // Arrange
    const key = "ArrowRight"
    // Act
    const target = getSortableTarget({ key, at: 1, last: 3, orientation: "vertical", rtl: false })
    // Assert
    assert.isNull(target)
  })

  it("lands after a later row, shifted for the removed source", () => {
    // Arrange
    const over = 2
    // Act
    const slot = getSortableDropSlot({ from: 0, over, after: true })
    // Assert
    assert.strictEqual(slot, 2)
  })

  it("lands before an earlier row", () => {
    // Arrange
    const over = 1
    // Act
    const slot = getSortableDropSlot({ from: 3, over, after: false })
    // Assert
    assert.strictEqual(slot, 1)
  })
})
