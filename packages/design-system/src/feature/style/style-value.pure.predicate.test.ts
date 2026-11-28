import { assert, describe, it } from "@effect/vitest"
import { isStyleValue } from "./style-value.pure.predicate.ts"

describe("isStyleValue", () => {
  it("is true for a typed style value", () => {
    // Arrange
    const value = { _tag: "Length", unit: "px", value: 4 }
    // Act
    const result = isStyleValue({ value })
    // Assert
    assert.isTrue(result)
  })
  it("is false for a CSS string or a token", () => {
    // Arrange
    const values = ["flex", "var(--spacing-3)", 0]
    // Act
    const results = values.map((value) => isStyleValue({ value }))
    // Assert
    assert.deepStrictEqual(results, [false, false, false])
  })
})
