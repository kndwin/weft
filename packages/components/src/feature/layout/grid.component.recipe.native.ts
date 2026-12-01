import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import { GridBaseRecipe } from "./grid.component.recipe.ts"

export const GridNativeRecipe = Recipe.makeOverride(
  GridBaseRecipe,
  Native.Target
)({
  base: { root: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, width: Style.Length.Fill } }
})
