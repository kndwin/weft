import { assert, describe, it } from "@effect/vitest"
import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as SwiftUI from "@weft/engine-swiftui/swiftui"
import { getSwiftUIStyles } from "./resolve.pure.ts"

const ChipParts = Kit.makeSingle("Chip", { pressed: "[data-pressed]", hover: "[data-hover]" })

const ChipRecipe = Recipe.make(ChipParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      flexDirection: Style.FlexDirection.Column,
      alignItems: Style.Align.Center,
      gap: "var(--spacing-1)",
      padding: "var(--spacing-2)",
      paddingInline: "var(--spacing-3)",
      height: "var(--size-control)",
      width: Style.Length.Fill,
      borderRadius: "var(--radius-control)",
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
      "--spacing-1": "4px",
      "--spacing-2": "0.5rem",
      "--spacing-3": "12px",
      "--size-control": "32px",
      "--radius-control": "6px",
      "--accent-9": "oklch(0.488 0.243 264.376)",
      "--accent-contrast": "#ffffff",
      "--text-2": "14px",
      "--weight-semibold": "600",
      "--font-body": '"Geist", system-ui, sans-serif',
      "--shadow-control": "0 1px 2px rgb(0 0 0 / 0.05)"
    },
    modes: { dark: { "--accent-9": "#6e56cf", "--accent-contrast": "#111111" } }
  }
}

const ChipSwiftUIRecipe = Recipe.makeOverride(
  ChipRecipe,
  SwiftUI.Target
)({ base: { root: { textStyle: SwiftUI.TextStyle.Headline, fontDesign: SwiftUI.FontDesign.Rounded } } })

const getRoot = (input: Record<string, unknown>) =>
  (getSwiftUIStyles({ recipe: ChipRecipe, theme, ...input } as never) as Record<string, any>)["root"]

describe("getSwiftUIStyles", () => {
  it("lays a box out in points, with padding as insets and a full width as a fill frame", () => {
    // Arrange
    const input = {}
    // Act
    const { box } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [box.height, box.maxWidth, box.width, box.cornerRadius, box.padding],
      [32, "fill", undefined, 6, { top: 8, leading: 12, bottom: 8, trailing: 12 }]
    )
  })

  it("pairs each colour's light and dark value", () => {
    // Arrange
    const input = {}
    // Act
    const { box, label } = getRoot(input)
    // Assert
    assert.deepStrictEqual(
      [box.fill, box.border, label.foreground],
      [
        { light: "#1447e6", dark: "#6e56cf" },
        { color: { light: "#1447e6", dark: "#6e56cf" }, width: 1 },
        { light: "#ffffff", dark: "#111111" }
      ]
    )
  })

  it("picks the container and aligns its children on SwiftUI's axis", () => {
    // Arrange
    const input = {}
    // Act
    const { container, stack } = getRoot(input)
    // Assert
    assert.deepStrictEqual([container, stack], ["stack", { spacing: 4, alignment: "center" }])
  })

  it("turns text styles into label props", () => {
    // Arrange
    const input = {}
    // Act
    const { text } = getRoot(input)
    // Assert
    assert.deepStrictEqual(text, { fontSize: 14, fontWeight: "semibold", lineLimit: 1, lineSpacing: 7 })
  })

  it("applies pressed and hover states and keeps a colour-mix alpha", () => {
    // Arrange
    const input = { states: { pressed: true, hover: true } }
    // Act
    const { box } = getRoot(input)
    // Assert
    assert.deepStrictEqual([box.fill, box.opacity], [{ light: "#1447e6cc", dark: "#6e56cfcc" }, 0.9])
  })

  it("takes a text style and font design from a SwiftUI override", () => {
    // Arrange
    const input = { recipe: ChipSwiftUIRecipe }
    // Act
    const { label, text } = getRoot(input)
    // Assert
    assert.deepStrictEqual([label.textStyle, text.fontDesign], ["headline", "rounded"])
  })

  it("lists what SwiftUI can't show", () => {
    // Arrange
    const input = {}
    // Act
    const { dropped } = getRoot(input)
    // Assert
    assert.deepStrictEqual(dropped, ["boxShadow"])
  })
})
