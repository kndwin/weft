import { Layer, Schema } from "effect"
import { assert, describe, it } from "@effect/vitest"
import * as EngineTarget from "@weft/design-system/EngineTarget"
import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Theme from "@weft/design-system/Theme"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Variant from "@weft/design-system/Variant"
import * as Web from "@weft/engine-html-css/Web"
import { composeOutput, getThemeSelector } from "./adapter.pure.ts"

const Colors = TokenColor.make("color", ["accent"])
const Spacing = TokenLength.make("spacing", [2])
const Parts = Kit.makeSingle("Card", { open: "[data-open]" })

describe("composeOutput", () => {
  it("turns a Recipe into one CSS recipe per slot, with states as selectors", () => {
    // Arrange
    const CardBaseRecipe = Recipe.make(Parts)({
      base: { root: { color: Colors.accent, states: { open: { opacity: Style.Opacity({ value: 1 }) } } } }
    })
    // Act
    const out = composeOutput({ value: CardBaseRecipe, exportName: "CardBaseRecipe" })
    // Assert
    assert.strictEqual(out?.recipesAt, "slots")
    assert.strictEqual(out?.recipes?.root?.debugId, "Card_root")
    assert.deepStrictEqual(out?.recipes?.root?.base, {
      color: "var(--color-accent)",
      selectors: { "&[data-open]": { opacity: "1" } }
    })
  })

  it("keeps a compound rule on each slot it styles", () => {
    // Arrange
    const CardBaseRecipe = Recipe.make(Parts)({
      variants: {
        tone: Variant.make(Schema.Literals(["plain", "loud"]), { plain: {}, loud: {} }),
        raised: Variant.makeFlag({})
      },
      compound: [{ when: { tone: "loud", raised: true }, root: { color: Colors.accent } }]
    })
    // Act
    const out = composeOutput({ value: CardBaseRecipe, exportName: "CardBaseRecipe" })
    // Assert
    assert.deepStrictEqual(out?.recipes?.root?.compoundVariants, [
      { variants: { tone: "loud", raised: true }, style: { color: "var(--color-accent)" } }
    ])
  })

  it("turns a Theme into global rules", () => {
    // Arrange
    const theme = Theme.make({ Colors }, { name: "t", layer: Layer.succeed(Colors, { accent: "#000" }) })
    // Act
    const out = composeOutput({ value: theme, exportName: "t" })
    // Assert
    assert.deepStrictEqual(out?.globals, [
      { kind: "global", selector: '[data-theme="t"]', vars: { "--color-accent": "#000" } }
    ])
  })

  it("leaves anything else alone", () => {
    // Arrange
    const value = 42
    // Act
    const out = composeOutput({ value: value, exportName: "answer" })
    // Assert
    assert.isUndefined(out)
  })
  it("prints typed values as CSS", () => {
    // Arrange
    const CardBaseRecipe = Recipe.make(Parts)({
      base: { root: { display: Style.Display.Flex, gap: Spacing({ value: 2 }) } }
    })
    // Act
    const out = composeOutput({ value: CardBaseRecipe, exportName: "CardBaseRecipe" })
    // Assert
    assert.deepStrictEqual(out?.recipes?.root?.base, { display: "flex", gap: "var(--spacing-2)" })
  })

  it("compiles a web override, named after its recipe", () => {
    // Arrange
    const CardBaseRecipe = Recipe.make(Parts)({ base: { root: { display: Style.Display.Flex } } })
    const CardWebRecipe = Recipe.makeOverride(
      CardBaseRecipe,
      Web.Target
    )({ base: { root: { cursor: Web.Cursor({ value: "pointer" }) } } })
    // Act
    const out = composeOutput({ value: CardWebRecipe, exportName: "CardWebRecipe" })
    // Assert
    assert.strictEqual(out?.recipes?.root?.debugId, "Card_root")
    assert.deepStrictEqual(out?.recipes?.root?.base, { display: "flex", cursor: "pointer" })
  })

  it("leaves another target's override out", () => {
    // Arrange
    const Terminal = EngineTarget.make("terminal", { extensions: Schema.Struct({}) })
    const CardBaseRecipe = Recipe.make(Parts)({ base: { root: { display: Style.Display.Flex } } })
    // Act
    const out = composeOutput({ value: Recipe.makeOverride(CardBaseRecipe, Terminal)({}), exportName: "CardTuiRecipe" })
    // Assert
    assert.isUndefined(out)
  })
})

describe("getThemeSelector", () => {
  it("scopes a theme by name and mode, and the default theme to :root too", () => {
    // Arrange
    const inputs = [
      { name: "t", isDefault: false },
      { name: "t", isDefault: true, mode: "dark" }
    ]
    // Act
    const selectors = inputs.map(getThemeSelector)
    // Assert
    assert.deepStrictEqual(selectors, [
      '[data-theme="t"]',
      ':root[data-mode="dark"], [data-theme="t"][data-mode="dark"]'
    ])
  })
})
