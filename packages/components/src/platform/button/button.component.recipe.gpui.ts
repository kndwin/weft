import * as Recipe from "@weft/design-system/recipe"
import * as Gpui from "@weft/engine-gpui/gpui"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonGpuiRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Gpui.Target
)({ base: { root: { cursor_pointer: true } } })
