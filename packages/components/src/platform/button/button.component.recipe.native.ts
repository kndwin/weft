import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"
import * as Tokens from "../token/contract.token.ts"

export const ButtonNativeRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      flexDirection: Style.FlexDirection.Row,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      states: { active: { opacity: Style.Opacity({ value: 0.85 }) } }
    }
  }
})
