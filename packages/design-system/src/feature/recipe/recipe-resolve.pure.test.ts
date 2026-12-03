import { assert, describe, it } from "@effect/vitest"
import { Schema } from "effect"
import * as Kit from "../../platform/kit/kit.make.ts"
import * as Variant from "../../platform/variant/variant.make.ts"
import * as Recipe from "./recipe.make.ts"
import * as EngineTarget from "../../platform/target/engine-target.make.ts"
import { getModeVars, getSlotDeclarations, getThemeRecipe } from "./recipe-resolve.pure.ts"

const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

const BadgeRecipe = Recipe.make(BadgeParts)({
  base: { root: { color: "var(--gray-12)", states: { active: { color: "var(--accent-11)" } } } },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      { plain: {}, accent: { root: { background: "var(--accent-9)" } } },
      { default: "plain" }
    ),
    pill: Variant.makeFlag({ root: { paddingInline: "var(--spacing-2)" } })
  },
  compound: [{ when: { tone: "accent", pill: true }, root: { fontWeight: "var(--weight-semibold)" } }]
} as never)

describe("getSlotDeclarations", () => {
  it("lists the base, then variants, then compound rules, then active states", () => {
    // Arrange
    const input = { recipe: BadgeRecipe, props: { tone: "accent", pill: true }, states: { active: true } }
    // Act
    const declarations = getSlotDeclarations(input as never) as Record<
      string,
      ReadonlyArray<readonly [string, unknown]>
    >
    // Assert
    assert.deepStrictEqual(declarations["root"], [
      ["color", "var(--gray-12)"],
      ["color", "var(--accent-11)"],
      ["background", "var(--accent-9)"],
      ["paddingInline", "var(--spacing-2)"],
      ["fontWeight", "var(--weight-semibold)"]
    ])
  })

  it("uses each variant's default when a prop is missing", () => {
    // Arrange
    const input = { recipe: BadgeRecipe }
    // Act
    const declarations = getSlotDeclarations(input as never) as Record<
      string,
      ReadonlyArray<readonly [string, unknown]>
    >
    // Assert
    assert.deepStrictEqual(declarations["root"], [["color", "var(--gray-12)"]])
  })
})

describe("getModeVars", () => {
  it("lays the mode's vars over the base", () => {
    // Arrange
    const theme = { vars: { base: { "--a": "1", "--b": "2" }, modes: { dark: { "--b": "3" } } } }
    // Act
    const vars = getModeVars({ theme, mode: "dark" })
    // Assert
    assert.deepStrictEqual(vars, { "--a": "1", "--b": "3" })
  })

  it("swaps in the theme's recipe for the same kit and target", () => {
    // Arrange
    const Phone = EngineTarget.make("phone", { extensions: Schema.Struct({}) })
    const BadgePhone = Recipe.makeOverride(BadgeRecipe, Phone)({})
    const Inked = Recipe.makeForTheme(BadgePhone, "ink", Phone)({ base: { root: { color: "var(--gray-1)" } } } as never)
    const theme = { vars: { base: {}, modes: {} }, recipes: [Inked] }
    // Act
    const swapped = getThemeRecipe({ recipe: BadgePhone, theme })
    const kept = getThemeRecipe({ recipe: BadgeRecipe, theme })
    // Assert
    assert.strictEqual(swapped, Inked)
    assert.strictEqual(kept, BadgeRecipe)
  })
})
