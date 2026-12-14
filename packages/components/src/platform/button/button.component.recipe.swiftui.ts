import * as Recipe from "@weft/design-system/recipe"
import * as SwiftUI from "@weft/engine-swiftui/swiftui"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonSwiftUIRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  SwiftUI.Target
)({ base: { root: { fixedSize: true } } })
