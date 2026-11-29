import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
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
