import { assert, describe, it } from "@effect/vitest"
import { astryx } from "@weft/theme-astryx"
import { getMode, getOtherMode, getTheme, getThemeVars } from "./theme.pure.ts"

describe("theme", () => {
  it("layers a mode's variables over the base", () => {
    // Arrange
    const theme = astryx
    // Act
    const light = getThemeVars({ theme, mode: "light" })
    const dark = getThemeVars({ theme, mode: "dark" })
    // Assert
    assert.notStrictEqual(light["--gray-1"], dark["--gray-1"])
    assert.strictEqual(light["--radius-control"], dark["--radius-control"])
  })

  it("finds a theme by name, falling back to the first", () => {
    // Arrange
    const names = ["astryx", "nope"]
    // Act
    const found = names.map((name) => getTheme({ name }).name)
    // Assert
    assert.deepStrictEqual(found, ["astryx", "shadcn"])
  })
})

describe("mode", () => {
  it("follows the system until a mode is chosen", () => {
    // Arrange
    const inputs = [
      { chosen: undefined, system: "dark" as const },
      { chosen: "light" as const, system: "dark" as const }
    ]
    // Act
    const modes = inputs.map((input) => getMode(input))
    // Assert
    assert.deepStrictEqual(modes, ["dark", "light"])
  })

  it("swaps light and dark", () => {
    // Arrange
    const modes = ["light", "dark"] as const
    // Act
    const others = modes.map((mode) => getOtherMode({ mode }))
    // Assert
    assert.deepStrictEqual(others, ["dark", "light"])
  })
})
