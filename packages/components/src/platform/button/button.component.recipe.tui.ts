import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonTuiRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Tui.Target
)({
  base: { root: { border: Tui.Border.Rounded, states: { focusVisible: { attributes: [Tui.Attribute.Bold] } } } },
  variants: { tone: { ghost: { root: { border: Tui.Border.Single } } } }
})
