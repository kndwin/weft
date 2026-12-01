import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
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
