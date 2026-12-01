import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { TooltipBaseRecipe } from "./tooltip.component.recipe.ts"

export const TooltipNativeRecipe = Recipe.makeOverride(
  TooltipBaseRecipe,
  Native.Target
)({
  base: {
    positioner: { gap: Tokens.Spacing({ value: 1 }) },
    popup: {
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    }
  }
})
