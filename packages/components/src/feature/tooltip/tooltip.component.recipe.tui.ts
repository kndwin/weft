import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { TooltipBaseRecipe } from "./tooltip.component.recipe.ts"

export const TooltipTuiRecipe = Recipe.makeOverride(
  TooltipBaseRecipe,
  Tui.Target
)({
  base: { popup: { border: Tui.Border.Half } }
})
