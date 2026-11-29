import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenuBaseRecipe } from "./menu.component.recipe.ts"

export const MenuNativeRecipe = Recipe.makeOverride(
  MenuBaseRecipe,
  Native.Target
)({
  base: {
    positioner: { paddingTop: Tokens.Spacing({ value: 1 }) },
    popup: {
      minWidth: Style.Length.Zero,
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    },
    item: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous }
  }
})
