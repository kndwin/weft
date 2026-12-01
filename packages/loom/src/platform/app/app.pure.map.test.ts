import { assert, describe, it } from "@effect/vitest"
import { mapWidthToCss } from "./app.pure.map.ts"

describe("mapWidthToCss", () => {
  it("names phone, tablet and desktop widths, takes pixels, and fills otherwise", () => {
    // Arrange
    const widths = ["phone", "tablet", "desktop", "600", ""]
    // Act
    const css = widths.map((width) => mapWidthToCss({ width }))
    // Assert
    assert.deepStrictEqual(css, ["390px", "820px", "1280px", "600px", "100%"])
  })
})
