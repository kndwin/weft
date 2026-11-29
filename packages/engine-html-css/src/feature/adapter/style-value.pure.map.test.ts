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

describe("mapStyleValueToCss for web values", () => {
  it("prints transforms, grid tracks, var() and calc()", () => {
    // Arrange
    const values = [
      { _tag: "Translate", x: { _tag: "Percent", value: -50 }, y: { _tag: "Percent", value: -50 } },
      {
        _tag: "GridTemplate",
        value: [
          {
            _tag: "Repeat",
            count: 3,
            value: { _tag: "MinMax", min: { _tag: "Px", value: 0 }, max: { _tag: "Fr", value: 1 } }
          }
        ]
      },
      {
        _tag: "GridAreas",
        value: [
          ["header", "header"],
          ["start", "content"]
        ]
      },
      { _tag: "Calc", value: [1, "-", { _tag: "Var", name: "progress", fallback: 0 }] },
      { _tag: "TransitionProperty", value: ["opacity", "transform"] },
      { _tag: "Cursor", value: "pointer" }
    ]
    // Act
    const css = values.map((value) => mapStyleValueToCss({ value }))
    // Assert
    assert.deepStrictEqual(css, [
      "translate(-50%, -50%)",
      "repeat(3, minmax(0, 1fr))",
      '"header header" "start content"',
      "calc(1 - var(--progress, 0))",
      "opacity, transform",
      "pointer"
    ])
  })
})
