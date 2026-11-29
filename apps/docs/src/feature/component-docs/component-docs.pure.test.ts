import { assert, describe, it } from "@effect/vitest"
import { getInstallationSection } from "./component-docs.pure.ts"

describe("getInstallationSection", () => {
  it("installs with weft add and shows the recipe and its web override as they land in your app", () => {
    // Arrange
    const page = {
      id: "switch",
      area: "Components" as const,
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

  it("installs the terminal version on the terminal platform", () => {
    // Arrange
    const page = { id: "switch", area: "Components" as const, section: "Components", title: "Switch", lead: "" }
    const target = { component: "SwitchTui", module: "switch-tui", specimen: { checked: true } }
    // Act
    const section = getInstallationSection({ page, platform: "terminal", target })
    // Assert
    assert.deepStrictEqual(
      section.blocks.filter((block) => "code" in block).map((block) => block.code)[0],
      "pnpm weft add switch --platform terminal"
    )
  })

  it("says web only when the platform has no version", () => {
    // Arrange
    const page = { id: "calendar", area: "Components" as const, section: "Components", title: "Calendar", lead: "" }
    // Act
    const section = getInstallationSection({ page, platform: "ios" })
    // Assert
    assert.deepStrictEqual(section.blocks, [{ _tag: "Text", text: "Web only. Switch to Web to install it." }])
  })
})
