import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { TabsBaseRecipe } from "./tabs.component.recipe.ts"

export const TabsNativeRecipe = Recipe.makeOverride(
  TabsBaseRecipe,
  Native.Target
)({
  base: {
    list: {
      flexDirection: Style.FlexDirection.Row,
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 3 }),
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous
    },
    tab: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      flexShrink: Style.FlexFactor({ value: 1 }),
      flexBasis: Style.Length.Zero,
      minWidth: Style.Length.Zero,
      paddingInline: Tokens.Spacing({ value: 1 }),
      fontSize: Tokens.Text({ value: 1 }),
      height: Tokens.Size.Control1,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      states: { active: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } }
    }
  }
})
