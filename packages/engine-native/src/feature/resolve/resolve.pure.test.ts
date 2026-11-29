import { assert, describe, it } from "@effect/vitest"
import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as TokenShadow from "@weft/design-system/TokenShadow"
import * as Native from "../../platform/target/native.constant.ts"
import { getNativeStyles } from "./resolve.pure.ts"

const ChipParts = Kit.makeSingle("Chip", { pressed: "[data-pressed]" })

const ChipRecipe = Recipe.make(ChipParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      paddingInline: "var(--spacing-2)",
      height: "var(--size-control)",
      width: Style.Length.Fill,
      borderRadius: "var(--radius-full)",
      background: "var(--accent-9)",
      color: "var(--accent-contrast)",
      fontSize: "var(--text-2)",
      fontWeight: "var(--weight-semibold)",
      fontFamily: "var(--font-body)",
      lineHeight: Style.LineHeight({ value: 1.5 }),
      boxShadow: "var(--shadow-control)",
      whiteSpace: Style.WhiteSpace.NoWrap,
      states: { pressed: { background: "color-mix(in oklab, var(--accent-9) 80%, transparent)" } }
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

const Shadow = TokenShadow.make("shadow", ["overlay"])

const ChipNativeRecipe = Recipe.makeOverride(
  ChipRecipe,
  Native.Target
)({ base: { root: { boxShadow: Shadow.Overlay, borderCurve: Native.BorderCurve.Continuous } } })

const getRoot = (input: Record<string, unknown>) =>
  (getNativeStyles({ recipe: ChipRecipe, theme, ...input } as never) as Record<string, any>)["root"]

describe("getNativeStyles", () => {
  it("turns rem and px into points and keeps percentages", () => {
    // Arrange
    const input = {}
    // Act
    const { view } = getRoot(input)
    // Assert
    assert.deepStrictEqual([view.paddingInline, view.height, view.width, view.borderRadius], [8, 32, "100%", 9999])
  })

  it("converts oklch to hex and reads the mode's vars", () => {
    // Arrange
    const modes = [{}, { mode: "dark" }]
    // Act
    const colors = modes.map((input) => getRoot(input).view.backgroundColor)
    // Assert
    assert.deepStrictEqual(colors, ["#1447e6", "#6e56cf"])
  })

  it("puts text styles on the text, with a line height in points", () => {
    // Arrange
    const input = {}
    // Act
    const { text } = getRoot(input)
    // Assert
    assert.deepStrictEqual(text, {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "600",
      fontFamily: "Geist",
      lineHeight: 21
    })
  })

  it("turns a box shadow into native shadow props", () => {
    // Arrange
    const input = {}
    // Act
    const { view } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [view.shadowColor, view.shadowOffset, view.shadowOpacity, view.shadowRadius, view.elevation],
      ["#000000", { width: 0, height: 1 }, 0.05, 2, 2]
    )
  })

  it("takes a shadow token from a native override and keeps the first layer of the shadow", () => {
    // Arrange
    const vars = { ...theme.vars.base, "--shadow-overlay": "0 10px 30px -8px rgb(0 0 0 / 0.25), 0 1px 2px #000" }
    const input = { recipe: ChipNativeRecipe, theme: { vars: { base: vars, modes: {} } } }
    // Act
    const { view } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [view.shadowColor, view.shadowOffset, view.shadowOpacity, view.shadowRadius, view.elevation],
      ["#000000", { width: 0, height: 10 }, 0.25, 30, 20]
    )
  })

  it("applies an active state and keeps a colour-mix alpha", () => {
    // Arrange
    const input = { mode: "dark", states: { pressed: true } }
    // Act
    const { view } = getRoot(input)
    // Assert
    assert.strictEqual(view.backgroundColor, "#6e56cfcc")
  })

  it("keeps the alpha of a comma-form rgba colour", () => {
    // Arrange
    const input = { theme: { vars: { base: { ...theme.vars.base, "--accent-9": "rgba(0, 0, 0, 0.4)" }, modes: {} } } }
    // Act
    const { view } = getRoot(input)
    // Assert
    assert.strictEqual(view.backgroundColor, "#00000066")
  })

  it("lists what a native view can't show", () => {
    // Arrange
    const input = {}
    // Act
    const { dropped, view } = getRoot(input)
    // Assert
    assert.deepStrictEqual([dropped, view.display], [["whiteSpace"], "flex"])
  })
})
