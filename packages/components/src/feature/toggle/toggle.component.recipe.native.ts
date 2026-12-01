import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToggleBaseRecipe } from "./toggle.component.recipe.ts"

export const ToggleNativeRecipe = Recipe.makeOverride(
  ToggleBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous
    }
  }
})
