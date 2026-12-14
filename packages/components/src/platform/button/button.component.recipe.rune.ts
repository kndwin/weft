import * as Recipe from "@weft/design-system/recipe"
import * as Rune from "@weft/engine-rune/rune"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonRuneRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Rune.Target
)({ base: { root: { pressScale: 0.97 } } })
