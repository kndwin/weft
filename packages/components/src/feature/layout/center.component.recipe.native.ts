import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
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
