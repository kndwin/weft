import { assert, describe, it } from "@effect/vitest"
import { isRecipeDefinition } from "./recipe.pure.predicate.ts"

describe("isRecipeDefinition", () => {
  it("is true only for an uncompiled Recipe.make definition", () => {
    // Arrange
    const values = [{ "~weft": "Recipe" }, { "~weft": "Theme" }, null, "Recipe"]
    // Act
    const results = values.map((value) => isRecipeDefinition({ value }))
    // Assert
    assert.deepStrictEqual(results, [true, false, false, false])
  })
})
