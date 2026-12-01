import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SortableListBaseRecipe } from "./sortable-list.component.recipe.ts"

export const SortableListNativeRecipe = Recipe.makeOverride(
  SortableListBaseRecipe,
  Native.Target
)({
  base: {
    list: { gap: Tokens.Spacing({ value: 2 }) },
    item: {
      flexDirection: Style.FlexDirection.Row,
      paddingInline: Tokens.Spacing({ value: 3 }),
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      states: {
        focusVisible: { borderColor: Tokens.Accent({ value: 8 }), boxShadow: Tokens.Shadow.Overlay }
      }
    },
    handle: { fontSize: Tokens.Text({ value: 4 }), states: { focusVisible: { color: Tokens.Accent({ value: 9 }) } } }
  }
})
