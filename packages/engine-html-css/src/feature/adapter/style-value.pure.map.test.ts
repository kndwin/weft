import { assert, describe, it } from "@effect/vitest"
import { mapDeclToCss, mapStyleValueToCss } from "./style-value.pure.map.ts"

describe("mapStyleValueToCss", () => {
  it("prints each kind of value as CSS", () => {
    // Arrange
    const values = [
      { _tag: "Display", value: "inline-flex" },
      { _tag: "Px", value: 0 },
      { _tag: "Px", value: 12 },
      { _tag: "Percent", value: 100 },
      { _tag: "Auto" },
      { _tag: "NoLimit" },
      { _tag: "Opacity", value: 0.5 },
      { _tag: "LineHeight", value: 1.6 },
      { _tag: "FlexFactor", value: 1 }
    ]
    // Act
    const css = values.map((value) => mapStyleValueToCss({ value }))
    // Assert
    assert.deepStrictEqual(css, ["inline-flex", "0", "12px", "100%", "auto", "none", "0.5", "1.6", "1"])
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
