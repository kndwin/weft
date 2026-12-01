import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToolbarBaseRecipe } from "./toolbar.component.recipe.ts"

export const ToolbarNativeRecipe = Recipe.makeOverride(
  ToolbarBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      gap: Style.Length.Zero,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Control
    }
  }
})
