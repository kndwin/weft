import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import { CenterBaseRecipe } from "./center.component.recipe.ts"

export const CenterTuiRecipe = Recipe.makeOverride(
  CenterBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center
    }
  }
})
