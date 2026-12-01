import { assert, describe, it } from "@effect/vitest"
import { composeClassName, getRecipeClasses } from "./classes.pure.ts"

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

describe("composeClassName", () => {
  it("joins the defined, non-empty class names with spaces", () => {
    // Arrange
    const parts = ["Checkbox_root", undefined, "", "mine"]
    // Act
    const className = composeClassName({ parts })
    // Assert
    assert.strictEqual(className, "Checkbox_root mine")
  })
})
