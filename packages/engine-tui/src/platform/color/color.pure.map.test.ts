import { assert, describe, it } from "@effect/vitest"
import { Option } from "effect"
import { mapCssColorToHex } from "./color.pure.map.ts"

describe("mapCssColorToHex", () => {
  it("converts hex, rgb() and oklch() to #rrggbb", () => {
    // Arrange
    const colors = [
      "#FFF",
      "#0a3069",
      "rgb(255 0 0)",
      "rgb(0, 128, 255)",
      "oklch(1 0 0)",
      "oklch(0 0 0)",
      "oklch(0.577 0.245 27.325)"
    ]
    // Act
    const hex = colors.map((color) => Option.getOrUndefined(mapCssColorToHex({ color })))
    // Assert
    assert.deepStrictEqual(hex, ["#ffffff", "#0a3069", "#ff0000", "#0080ff", "#ffffff", "#000000", "#e7000b"])
  })
  it("has no color for transparent", () => {
    // Arrange
    const colors = ["transparent", "rgb(0 0 0 / 0)", "#00000000"]
    // Act
    const hex = colors.map((color) => mapCssColorToHex({ color }))
    // Assert
    assert.deepStrictEqual(hex, [Option.none(), Option.none(), Option.none()])
  })
})
