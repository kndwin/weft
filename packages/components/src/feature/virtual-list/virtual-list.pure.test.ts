import { assert, describe, it } from "@effect/vitest"
import { getVirtualWindow } from "./virtual-list.pure.ts"

describe("virtual list", () => {
  it("renders the initial count before the viewport is measured", () => {
    // Arrange
    const viewportSize = 0
    // Act
    const window = getVirtualWindow({
      count: 100,
      itemSize: 36,
      scrollOffset: 0,
      viewportSize,
      overscan: 3,
      initialCount: 20
    })
    // Assert
    assert.deepStrictEqual(window, { start: 0, end: 20, paddingStart: 0, paddingEnd: 80 * 36 })
  })

  it("renders the rows in view with an overscan around them", () => {
    // Arrange
    const scrollOffset = 36 * 499
    // Act
    const window = getVirtualWindow({
      count: 10000,
      itemSize: 36,
      scrollOffset,
      viewportSize: 360,
      overscan: 3,
      initialCount: 20
    })
    // Assert
    assert.deepStrictEqual(window, { start: 496, end: 512, paddingStart: 496 * 36, paddingEnd: (10000 - 512) * 36 })
  })

  it("clamps the window to the list", () => {
    // Arrange
    const scrollOffset = 36 * 10000
    // Act
    const window = getVirtualWindow({
      count: 10,
      itemSize: 36,
      scrollOffset,
      viewportSize: 360,
      overscan: 3,
      initialCount: 20
    })
    // Assert
    assert.deepStrictEqual(window, { start: 10, end: 10, paddingStart: 360, paddingEnd: 0 })
  })
})
