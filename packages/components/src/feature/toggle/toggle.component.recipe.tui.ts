import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { ToggleBaseRecipe } from "./toggle.component.recipe.ts"

export const ToggleTuiRecipe = Recipe.makeOverride(
  ToggleBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      border: Tui.Border.Half,
      states: {
        pressed: { attributes: [Tui.Attribute.Bold] },
        focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] }
      }
    }
  }
})
