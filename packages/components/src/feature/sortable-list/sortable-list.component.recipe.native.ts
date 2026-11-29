import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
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
        moving: {
          opacity: Style.Opacity({ value: 1 }),
          boxShadow: Tokens.Shadow.Overlay
        }
      }
    },
    handle: { fontSize: Tokens.Text({ value: 4 }), states: { moving: { color: Tokens.Accent({ value: 9 }) } } }
  }
})
