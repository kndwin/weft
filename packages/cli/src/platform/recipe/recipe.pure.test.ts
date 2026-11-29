import { assert, describe, it } from "@effect/vitest"
import { getRecipeCollisions } from "./recipe.pure.ts"

describe("getRecipeCollisions", () => {
  it("names a file two sources would be written to", () => {
    // Arrange
    const paths = [
      "src/platform/button/button-tui.component.ts",
      "src/platform/button/button.component.ts",
      "src/platform/button/button.component.recipe.ts",
      "src/platform/button/button.component.recipe.tui.ts"
    ]
    // Act
    const collisions = getRecipeCollisions({ paths })
    // Assert
    assert.deepStrictEqual(collisions, ["button.ts"])
  })

  it("finds nothing when every source has its own file", () => {
    // Arrange
    const paths = [
      "src/feature/dialog/dialog-tui.component.ts",
      "src/platform/button/button-tui.component.ts",
      "src/platform/button/button.component.recipe.tui.ts"
    ]
    // Act
    const collisions = getRecipeCollisions({ paths })
    // Assert
    assert.deepStrictEqual(collisions, [])
  })
})
