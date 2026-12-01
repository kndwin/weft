import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenubarBaseRecipe } from "./menubar.component.recipe.ts"

export const MenubarNativeRecipe = Recipe.makeOverride(
  MenubarBaseRecipe,
  Native.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius.Container, borderCurve: Native.BorderCurve.Continuous },
    trigger: {
      paddingInline: Tokens.Spacing({ value: 2 }),
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous
    }
  }
})
