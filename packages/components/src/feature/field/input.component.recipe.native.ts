import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { InputBaseRecipe } from "./input.component.recipe.ts"

export const InputNativeRecipe = Recipe.makeOverride(
  InputBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      states: { focusVisible: { borderColor: Tokens.Accent({ value: 9 }) } }
    }
  }
})
