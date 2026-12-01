import { assert, describe, it } from "@effect/vitest"
import * as EngineTarget from "@weft/design-system/engine-target"
import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Theme from "@weft/design-system/theme"
import * as TokenColor from "@weft/design-system/token-color"
import * as TokenLength from "@weft/design-system/token-length"
import * as TokenWeight from "@weft/design-system/token-weight"
import * as Variant from "@weft/design-system/variant"
import { Layer, Schema } from "effect"
import { getTuiStyles } from "./resolve.pure.ts"

const Colors = TokenColor.make("color", ["fg", "accent"])
const Spacing = TokenLength.make("spacing", [1, 2])
const Weight = TokenWeight.make("weight", ["regular", "semibold"])
const theme = Theme.make(
  { Colors, Spacing, Weight },
  {
    name: "t",
    layer: Layer.mergeAll(
      Layer.succeed(Colors, { fg: "#000000", accent: "oklch(1 0 0)" }),
      Layer.succeed(Spacing, { 1: 1, 2: 2 }),
      Layer.succeed(Weight, { regular: 400, semibold: 600 })
    ),
    modes: { dark: Layer.succeed(Colors, { fg: "#ffffff", accent: "#ff0000" }) }
  }
)
const Parts = Kit.makeSingle("Chip", { disabled: "[data-disabled]" })
const ChipBaseRecipe = Recipe.make(Parts)({
  base: {
    root: {
      display: Style.Display.Flex,
      paddingInline: Spacing({ value: 2 }),
      fontSize: Style.Length.Px({ value: 14 }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: { root: { color: Colors.Fg } },
        accent: { root: { color: Colors.Accent, fontWeight: Weight.Semibold } }
      },
      { default: "plain" }
    )
  }
})
const Terminal = EngineTarget.make("terminal", {
  extensions: Schema.Struct({ border: Schema.optionalKey(Schema.Literal("rounded")) })
})
const ChipTuiStyle = Recipe.makeOverride(ChipBaseRecipe, Terminal)({ base: { root: { border: "rounded" } } })

describe("getTuiStyles", () => {
  it("resolves the recipe's variants through the theme into box and text styles", () => {
    // Arrange
    const input = { recipe: ChipTuiStyle, theme, props: { tone: "accent" as const } }
    // Act
    const { root } = getTuiStyles(input)
    // Assert
    assert.deepStrictEqual(root.box, { visible: true, paddingRight: 2, paddingLeft: 2, borderStyle: "rounded" })
    assert.deepStrictEqual(root.text, { fg: "#ffffff", attributes: 1 })
  })

  it("reads a mode's tokens over the base ones", () => {
    // Arrange
    const input = { recipe: ChipTuiStyle, theme, mode: "dark", props: { tone: "accent" as const } }
    // Act
    const { root } = getTuiStyles(input)
    // Assert
    assert.strictEqual(root.text.fg, "#ff0000")
  })

  it("applies a state only while it's active", () => {
    // Arrange
    const states = [{ disabled: false }, { disabled: true }]
    // Act
    const attributes = states.map((s) => getTuiStyles({ recipe: ChipTuiStyle, theme, states: s }).root.attributes)
    // Assert
    assert.deepStrictEqual(attributes, [[], ["dim"]])
  })

  it("lists the styles a terminal can't show", () => {
    // Arrange
    const input = { recipe: ChipTuiStyle, theme }
    // Act
    const { root } = getTuiStyles(input)
    // Assert
    assert.deepStrictEqual(root.dropped, ["fontSize"])
  })
})
