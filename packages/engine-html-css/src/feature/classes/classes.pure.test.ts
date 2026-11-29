import { assert, describe, it } from "@effect/vitest"
import { getRecipeClasses } from "./classes.pure.ts"

describe("getRecipeClasses", () => {
  it("calls each compiled slot with only the recipe's variant props", () => {
    // Arrange
    const recipe = {
      kit: "Card",
      variants: { size: { values: ["1", "3"], default: "1" } },
      slots: { root: (props?: Readonly<Record<string, unknown>>) => `Card_root ${JSON.stringify(props)}` }
    }
    // Act
    const classes = getRecipeClasses({ recipe, props: { size: "3", other: 1 } as { readonly size?: string } })
    // Assert
    assert.strictEqual(classes.root, 'Card_root {"size":"3"}')
  })
})
