import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SwitchBaseRecipe } from "./switch.component.recipe.ts"

export const SwitchNativeRecipe = Recipe.makeOverride(
  SwitchBaseRecipe,
  Native.Target
)({
  base: {
    track: {
      borderRadius: Tokens.Radius.Full,
      borderCurve: Native.BorderCurve.Continuous,
      paddingInline: Tokens.Spacing({ value: 1 })
    },
    thumb: { borderRadius: Tokens.Radius.Full, boxShadow: Tokens.Shadow.Control }
  }
})
