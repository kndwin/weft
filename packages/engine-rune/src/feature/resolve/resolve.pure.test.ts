import { assert, describe, it } from "@effect/vitest"
import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Rune from "@weft/engine-rune/rune"
import { getRuneStyles } from "./resolve.pure.ts"

const ChipParts = Kit.makeSingle("Chip", { pressed: "[data-pressed]", hover: "[data-hover]" })

const ChipRecipe = Recipe.make(ChipParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: "space-between",
      paddingInline: "var(--spacing-2)",
      height: "var(--size-control)",
      width: Style.Length.Fill,
      borderRadius: "var(--radius-full)",
      borderWidth: "1px",
      borderColor: "var(--accent-9)",
      background: "var(--accent-9)",
      color: "var(--accent-contrast)",
      fontSize: "var(--text-2)",
      fontWeight: "var(--weight-semibold)",
      fontFamily: "var(--font-body)",
      lineHeight: Style.LineHeight({ value: 1.5 }),
      boxShadow: "var(--shadow-control)",
      whiteSpace: Style.WhiteSpace.NoWrap,
      cursor: "pointer",
      states: {
        pressed: { background: "color-mix(in oklab, var(--accent-9) 80%, transparent)" },
        hover: { opacity: "0.9" }
      }
    }
  }
} as never)

const theme = {
  vars: {
    base: {
      "--spacing-2": "0.5rem",
      "--size-control": "32px",
      "--radius-full": "9999px",
      "--accent-9": "oklch(0.488 0.243 264.376)",
      "--accent-contrast": "#ffffff",
      "--text-2": "14px",
      "--weight-semibold": "600",
      "--font-body": '"Geist", system-ui, sans-serif',
      "--shadow-control": "0 1px 2px rgb(0 0 0 / 0.05)"
    },
    modes: { dark: { "--accent-9": "#6e56cf" } }
  }
}

const ChipRuneRecipe = Recipe.makeOverride(
  ChipRecipe,
  Rune.Target
)({ base: { root: { font: Rune.Font.UiMedium, pressScale: 0.97, shadow: Rune.Elevation.Floating } } })

const getRoot = (input: Record<string, unknown>) =>
  (getRuneStyles({ recipe: ChipRecipe, theme, ...input } as never) as Record<string, any>)["root"]

describe("getRuneStyles", () => {
  it("turns rem and px into points, a full width into full and a pill radius into full", () => {
    // Arrange
    const input = {}
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual([style.px, style.h, style.w, style.radius, style.border], [8, 32, "full", "full", 1])
  })

  it("converts oklch to hex and reads the mode's vars", () => {
    // Arrange
    const modes = [{}, { mode: "dark" }]
    // Act
    const fills = modes.map((input) => getRoot(input).style.fill)
    // Assert
    assert.deepStrictEqual(fills, ["#1447e6", "#6e56cf"])
  })

  it("maps flex keywords, text and cursor to Rune's names", () => {
    // Arrange
    const input = {}
    // Act
    const { style, container } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [container, style.align, style.justify, style.color, style.size, style.weight, style.wrap, style.cursor],
      ["row", "center", "between", "#ffffff", 14, "semibold", "none", "pointer"]
    )
  })

  it("picks an elevation from the shadow's blur", () => {
    // Arrange
    const input = {}
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.strictEqual(style.shadow, "raised")
  })

  it("applies pressed and hover states and keeps a colour-mix alpha", () => {
    // Arrange
    const input = { mode: "dark", states: { pressed: true, hover: true } }
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual([style.fill, style.opacity], ["#6e56cfcc", 0.9])
  })

  it("takes Rune's own font, press scale and elevation from a Rune override", () => {
    // Arrange
    const input = { recipe: ChipRuneRecipe }
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual([style.font, style.pressScale, style.shadow], ["uiMedium", 0.97, "floating"])
  })

  it("lists what a Rune view can't show", () => {
    // Arrange
    const input = {}
    // Act
    const { dropped } = getRoot(input)
    // Assert
    assert.deepStrictEqual(dropped, ["fontFamily", "lineHeight"])
  })
})
