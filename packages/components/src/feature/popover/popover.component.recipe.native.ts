import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PopoverBaseRecipe } from "./popover.component.recipe.ts"

export const PopoverNativeRecipe = Recipe.makeOverride(
  PopoverBaseRecipe,
  Native.Target
)({
  base: {
    positioner: { gap: Tokens.Spacing({ value: 2 }) },
    popup: {
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    }
  }
})
