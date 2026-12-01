import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ProgressBaseRecipe } from "./progress.component.recipe.ts"

export const ProgressNativeRecipe = Recipe.makeOverride(
  ProgressBaseRecipe,
  Native.Target
)({
  base: {
    track: { borderRadius: Tokens.Radius.Full, borderCurve: Native.BorderCurve.Continuous },
    indicator: { bottom: Style.Length.Zero, left: Style.Length.Zero, borderRadius: Tokens.Radius.Full }
  }
})
