import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import { GridBaseRecipe } from "./grid.component.recipe.ts"

export const GridTuiRecipe = Recipe.makeOverride(
  GridBaseRecipe,
  Tui.Target
)({
  base: { root: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, width: Style.Length.Fill } }
})
