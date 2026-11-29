import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ComboboxBaseRecipe } from "./combobox.component.recipe.ts"

export const ComboboxNativeRecipe = Recipe.makeOverride(
  ComboboxBaseRecipe,
  Native.Target
)({
  base: {
    group: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous },
    input: { paddingInline: Tokens.Spacing({ value: 3 }), justifyContent: Style.Justify.Center },
    popup: {
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    },
    item: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous }
  }
})
