import { astryx } from "../../../../themes/astryx/src/astryx.theme.ts"
import { shadcn } from "../../../../themes/shadcn/src/shadcn.theme.ts"
import { assert, describe, it } from "@effect/vitest"
import { getControls, getCustomThemeSource, getOverrides, getThemeVars } from "./customize.pure.ts"
const themes = [shadcn, astryx]

const initialChoices = {
  custom: false,
  accent: null,
  gray: null,
  radius: null,
  sizing: null,
  font: null,
  mono: null,
  scale: 100
}

describe("theme builder", () => {
  it("names options by what they are, not by the theme they come from", () => {
    // Arrange
    const controls = getControls({ themes, theme: shadcn })
    // Act
    const labels = controls.flatMap((c) => c.options.map((o) => o.label))
    // Assert
    assert.notInclude(labels, "shadcn")
    assert.notInclude(labels, "astryx")
    assert.includeMembers(labels, ["blue", "Small", "Medium", "Compact", "Regular", "Geist", "Figtree"])
  })

  it("takes the whole accent scale from a Radix scale", () => {
    // Arrange
    const choices = { ...initialChoices, custom: true, accent: "blue" }
    // Act
    const vars = getOverrides({ choices, themes, theme: astryx, mode: "dark" })
    // Assert
    assert.deepStrictEqual(
      [vars["--accent-1"], vars["--accent-9"], vars["--accent-contrast"]],
      ["#0d1520", "#0090ff", "#ffffff"]
    )
  })

  it("generates the accent and gray scales from custom colours, as Radix does", () => {
    // Arrange
    const choices = { ...initialChoices, custom: true, accent: "#3d63dd", gray: "#8b8d98" }
    // Act
    const vars = getOverrides({ choices, themes, theme: shadcn, mode: "light" })
    // Assert
    assert.deepStrictEqual(
      [vars["--accent-9"], vars["--accent-10"], vars["--gray-1"], vars["--gray-12"]],
      ["#3d63dd", "#3657c3", "#fcfcfd", "#1e1f24"]
    )
  })

  it("scales length tokens", () => {
    // Arrange
    const choices = { ...initialChoices, custom: true, scale: 110 }
    // Act
    const vars = getOverrides({ choices, themes, theme: shadcn, mode: "light" })
    // Assert
    assert.strictEqual(vars["--spacing-4"], "17.6px")
  })

  it("overrides nothing until the custom theme is picked", () => {
    // Arrange
    const choices = { ...initialChoices, accent: "blue" }
    // Act
    const vars = getOverrides({ choices, themes, theme: shadcn, mode: "light" })
    // Assert
    assert.deepStrictEqual(vars, {})
  })

  it("writes the custom theme as layers, with the chosen accent", () => {
    // Arrange
    const choices = { ...initialChoices, custom: true, accent: "blue" }
    // Act
    const source = getCustomThemeSource({ choices, themes, theme: shadcn, name: "custom", tokensImport: "./tokens.ts" })
    // Assert
    const blue = getThemeVars({ theme: shadcn, mode: "light" })["--blue-9"]
    assert.include(source, 'export const custom = Theme.make(Tokens, {\n  name: "custom",\n  default: true,')
    assert.include(source, `    Layer.succeed(Tokens.Accent, {`)
    assert.include(source, `      9: ${JSON.stringify(blue)},`)
    assert.include(source, "  modes: {\n    dark: Layer.mergeAll(")
  })
})
