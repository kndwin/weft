import { assert, describe, it } from "@effect/vitest"
import { getContrastColor, getGeneratedScales, getRadixScale } from "./scale-generator.pure.ts"

describe("getGeneratedScales", () => {
  it("builds light scales around the chosen colours", () => {
    // Arrange
    const input = { appearance: "light", accent: "#3D63DD", gray: "#8B8D98", background: "#FFFFFF" } as const
    // Act
    const scales = getGeneratedScales(input)
    // Assert
    assert.deepStrictEqual(scales.accent, [
      "#fdfdfe",
      "#f7f9ff",
      "#edf2fe",
      "#dfeaff",
      "#d0dfff",
      "#bdd1ff",
      "#a6bff9",
      "#87a5ef",
      "#3d63dd",
      "#3657c3",
      "#395bc7",
      "#1d2e5c"
    ])
    assert.strictEqual(scales.accentContrast, "#ffffff")
    assert.strictEqual(scales.gray[11], "#1e1f24")
  })

  it("builds dark scales against a dark background", () => {
    // Arrange
    const input = { appearance: "dark", accent: "#7c66dc", gray: "#2b2b2b", background: "#202020" } as const
    // Act
    const scales = getGeneratedScales(input)
    // Assert
    assert.deepStrictEqual(
      [scales.accent[0], scales.accent[8], scales.accent[10], scales.gray[0], scales.gray[11]],
      ["#1f1e2c", "#7c66dc", "#b4a7ff", "#202020", "#eeeeee"]
    )
  })

  it("uses the gray scale when the accent is pure black", () => {
    // Arrange
    const input = { appearance: "light", accent: "#000000", gray: "#8B8D98", background: "#FFFFFF" } as const
    // Act
    const scales = getGeneratedScales(input)
    // Assert
    assert.deepStrictEqual([scales.accent[0], scales.accent[8]], ["#fcfcfd", "#000000"])
  })
})

describe("getRadixScale", () => {
  it("reads a published Radix scale for the appearance", () => {
    // Arrange
    const input = { name: "blue", appearance: "light" } as const
    // Act
    const scale = getRadixScale(input)
    // Assert
    assert.deepStrictEqual([scale.length, scale[8]], [12, "#0090ff"])
  })
})

describe("getContrastColor", () => {
  it("puts dark text on light step 9 colours", () => {
    // Arrange
    const colors = ["#0090ff", "#ffe629"]
    // Act
    const results = colors.map((color) => getContrastColor({ color }))
    // Assert
    assert.strictEqual(results[0], "#ffffff")
    assert.notStrictEqual(results[1], "#ffffff")
  })
})
