import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import { CenterBaseRecipe } from "./center.component.recipe.ts"

export const CenterNativeRecipe = Recipe.makeOverride(
  CenterBaseRecipe,
  Native.Target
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
