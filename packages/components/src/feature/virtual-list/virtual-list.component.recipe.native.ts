import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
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
    list: {
      position: Style.Position.Absolute,
      top: Tokens.Spacing({ value: 1 }),
      bottom: Tokens.Spacing({ value: 1 }),
      right: Tokens.Spacing({ value: 1 }),
      width: Tokens.Spacing({ value: 1 }),
      color: Tokens.Gray({ value: 8 })
    },
    item: { flexDirection: Style.FlexDirection.Row }
  }
})
