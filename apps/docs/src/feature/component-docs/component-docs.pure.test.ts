import { assert, describe, it } from "@effect/vitest"
import { getInstallationSection } from "./component-docs.pure.ts"

describe("getInstallationSection", () => {
  it("installs with weft add and shows the recipe and its web override as they land in your app", () => {
    // Arrange
    const page = {
      id: "switch",
      section: "Components" as const,
      title: "Switch",
      lead: "",
      recipe: 'import * as Tokens from "../../platform/token/contract.token.ts"',
      recipeFile: "packages/components/src/feature/switch/switch.component.recipe.ts",
      webRecipe: 'import { SwitchBaseRecipe } from "./switch.component.recipe.ts"',
      webRecipeFile: "packages/components/src/feature/switch/switch.component.recipe.web.ts"
    }
    // Act
    const section = getInstallationSection({ page })
    // Assert
    assert.deepStrictEqual(
      section.blocks.filter((block) => "code" in block).map((block) => [block.code, block.title]),
      [
        ["pnpm weft add switch", undefined],
        ['import * as Tokens from "./tokens.ts"', "src/components/ui/switch.component.recipe.ts"],
        [
          'import { SwitchBaseRecipe } from "./switch.component.recipe.ts"',
          "src/components/ui/switch.component.recipe.web.ts"
        ]
      ]
    )
  })
})
