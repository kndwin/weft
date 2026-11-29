import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { SwitchBaseRecipe } from "./switch.component.recipe.ts"

export const SwitchTuiRecipe = Recipe.makeOverride(
  SwitchBaseRecipe,
  Tui.Target
)({
  base: { root: { states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } } } }
})
