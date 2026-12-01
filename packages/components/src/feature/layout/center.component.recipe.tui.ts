import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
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
