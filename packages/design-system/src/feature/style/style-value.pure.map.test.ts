import { assert, describe, it } from "@effect/vitest"
import { mapDeclToCss, mapStyleValueToCss } from "./style-value.pure.map.ts"

describe("mapStyleValueToCss", () => {
  it("prints each kind of value as CSS", () => {
    // Arrange
    const values = [
      { _tag: "Keyword", kind: "Display", value: "inline-flex" },
      { _tag: "Length", unit: "px", value: 0 },
      { _tag: "Length", unit: "px", value: 12 },
      { _tag: "Length", unit: "percent", value: 100 },
      { _tag: "Length", unit: "auto", value: 0 },
      { _tag: "Opacity", value: 0.5 },
      { _tag: "LineHeight", value: 1.6 }
    ] as const
    // Act
    const css = values.map((value) => mapStyleValueToCss({ value }))
    // Assert
    assert.deepStrictEqual(css, ["inline-flex", "0", "12px", "100%", "auto", "0.5", "1.6"])
  })
})

describe("mapDeclToCss", () => {
  it("prints typed values and keeps tokens and strings as they are", () => {
    // Arrange
    const decl = { opacity: { _tag: "Opacity", value: 0.5 }, gap: "var(--spacing-3)", cursor: "pointer" }
    // Act
    const css = mapDeclToCss({ decl })
    // Assert
    assert.deepStrictEqual(css, { opacity: "0.5", gap: "var(--spacing-3)", cursor: "pointer" })
  })
})
