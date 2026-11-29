import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import { GridBaseRecipe } from "./grid.component.recipe.ts"

export const GridNativeRecipe = Recipe.makeOverride(
  GridBaseRecipe,
  Native.Target
)({
  base: { root: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, width: Style.Length.Fill } }
})
