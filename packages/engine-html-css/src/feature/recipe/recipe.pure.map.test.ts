import { assert, describe, it } from "@effect/vitest"
import { mapRecipeToCompiledRecipe } from "./recipe.pure.map.ts"
import { composeRecipe } from "./runtime.pure.ts"

const source = {
  kind: "recipe",
  debugId: "Card_root",
  base: { color: "red" },
  variants: { size: { 1: { padding: 4 }, 3: { padding: 16 } } },
  defaultVariants: { size: "1" },
  compoundVariants: [{ variants: { size: "3" }, style: { fontWeight: 600 } }]
} as const

describe("compileRecipe", () => {
  it("emits one rule per class", () => {
    // Arrange
    const scope = "card.ts"
    // Act
    const { css, runtime } = mapRecipeToCompiledRecipe({ recipe: source, scope: scope, debug: true })
    // Assert
    assert.deepStrictEqual(css, [
      `.${runtime.base}{color:red}`,
      `.${runtime.variants.size!["1"]}{padding:4px}`,
      `.${runtime.variants.size!["3"]}{padding:16px}`,
      `.${runtime.compound[0]!.className}{font-weight:600}`
    ])
  })

  it("produces a runtime the browser recipe understands", () => {
    // Arrange
    const { runtime } = mapRecipeToCompiledRecipe({ recipe: source, scope: "card.ts", debug: true })
    // Act
    const classes = composeRecipe({ runtime })({ size: "3" }).split(" ")
    // Assert
    assert.deepStrictEqual(classes, [runtime.base, runtime.variants.size!["3"], runtime.compound[0]!.className])
  })

  it("scopes a theme's replacement to the theme and keeps the base classes", () => {
    // Arrange
    const base = mapRecipeToCompiledRecipe({ recipe: source, scope: "card.ts", debug: true })
    // Act
    const { css, runtime } = mapRecipeToCompiledRecipe({ recipe: source, scope: "card.ts", debug: true, theme: "ink" })
    // Assert
    const at = (cls: string) => `[data-theme="ink"] .${cls}.${cls}.${cls}`
    const large = runtime.variants.size!["3"]!
    assert.deepStrictEqual(runtime, base.runtime)
    assert.deepStrictEqual(css, [
      `${at(runtime.base)}{all:unset}`,
      `${at(runtime.base)}{color:red}`,
      `${at(runtime.variants.size!["1"]!)}{padding:4px}`,
      `${at(large)}{padding:16px}`,
      `${at(large)}{font-weight:600}`
    ])
  })
})
