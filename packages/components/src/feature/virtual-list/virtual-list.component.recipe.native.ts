import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { VirtualListBaseRecipe } from "./virtual-list.component.recipe.ts"

export const VirtualListNativeRecipe = Recipe.makeOverride(
  VirtualListBaseRecipe,
  Native.Target
)({
  base: {
    viewport: {
      overflow: Style.Overflow.Hidden,
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    list: { background: Tokens.Gray({ value: 8 }), borderRadius: Tokens.Radius.Full },
    item: {
      borderBottomWidth: Tokens.Stroke.Border,
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Gray({ value: 4 })
    }
  }
})
