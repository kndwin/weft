import { assert, describe, it } from "@effect/vitest"
import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Gpui from "@weft/engine-gpui/gpui"
import { getGpuiStyles } from "./resolve.pure.ts"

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
      maxWidth: "50%",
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
      letterSpacing: "0.01em",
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

const ChipGpuiRecipe = Recipe.makeOverride(
  ChipRecipe,
  Gpui.Target
)({ base: { root: { shadow_lg: true, overflow_hidden: true } } })

const getRoot = (input: Record<string, unknown>) =>
  (getGpuiStyles({ recipe: ChipRecipe, theme, ...input } as never) as Record<string, any>)["root"]

describe("getGpuiStyles", () => {
  it("turns rem and px into pixels, a full width into w_full and keeps percentages", () => {
    // Arrange
    const input = {}
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [style.px, style.h, style.w_full, style.w, style.max_w, style.rounded, style.border],
      [8, 32, true, undefined, "50%", 9999, 1]
    )
  })

  it("converts oklch to hex and reads the mode's vars", () => {
    // Arrange
    const modes = [{}, { mode: "dark" }]
    // Act
    const backgrounds = modes.map((input) => getRoot(input).style.bg)
    // Assert
    assert.deepStrictEqual(backgrounds, ["#1447e6", "#6e56cf"])
  })

  it("turns flex keywords and the cursor into GPUI flags", () => {
    // Arrange
    const input = {}
    // Act
    const { style, container } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [container, style.items_center, style.justify_between, style.cursor_pointer, style.shadow_xs],
      ["row", true, true, true, true]
    )
  })

  it("puts text styles under GPUI's names, with a line height in pixels", () => {
    // Arrange
    const input = {}
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [style.text_color, style.text_size, style.font_weight, style.font_family, style.line_height],
      ["#ffffff", 14, 600, "Geist", 21]
    )
  })

  it("applies pressed and hover states and keeps a colour-mix alpha", () => {
    // Arrange
    const input = { mode: "dark", states: { pressed: true, hover: true } }
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual([style.bg, style.opacity], ["#6e56cfcc", 0.9])
  })

  it("takes GPUI flags from a GPUI override", () => {
    // Arrange
    const input = { recipe: ChipGpuiRecipe }
    // Act
    const { style } = getRoot(input)
    // Assert
    assert.deepStrictEqual([style.shadow_lg, style.overflow_hidden], [true, true])
  })

  it("lists what a GPUI element can't show", () => {
    // Arrange
    const input = {}
    // Act
    const { dropped } = getRoot(input)
    // Assert
    assert.deepStrictEqual(dropped, ["letterSpacing"])
  })
})
