import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SelectBaseRecipe } from "./select.component.recipe.ts"

export const SelectNativeRecipe = Recipe.makeOverride(
  SelectBaseRecipe,
  Native.Target
)({
  base: {
    root: { flexDirection: Style.FlexDirection.Column, gap: Tokens.Spacing({ value: 1 }) },
    trigger: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous },
    popup: {
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    },
    item: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous }
  }
})
