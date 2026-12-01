import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AvatarBaseRecipe } from "./avatar.component.recipe.ts"

export const AvatarNativeRecipe = Recipe.makeOverride(
  AvatarBaseRecipe,
  Native.Target
)({
  base: { root: { borderCurve: Native.BorderCurve.Continuous } },
  variants: {
    shape: {
      circle: { root: { borderRadius: Tokens.Radius.Full } },
      square: { root: { borderRadius: Tokens.Radius.AvatarSquare } }
    }
  }
})
