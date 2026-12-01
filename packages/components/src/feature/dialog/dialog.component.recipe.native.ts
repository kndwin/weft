import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DialogBaseRecipe } from "./dialog.component.recipe.ts"

export const DialogNativeRecipe = Recipe.makeOverride(
  DialogBaseRecipe,
  Native.Target
)({
  base: {
    backdrop: {
      background: TokenColor.makeAlpha({ color: Tokens.BlackA({ value: 12 }), percent: 40 }),
      flexGrow: Style.FlexFactor({ value: 1 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    viewport: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      justifyContent: Style.Justify.Center,
      padding: Tokens.Spacing({ value: 2 })
    },
    popup: {
      padding: Tokens.Spacing({ value: 4 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    },
    close: {
      position: Style.Position.Relative,
      top: Style.Length.Zero,
      right: Style.Length.Zero,
      paddingInline: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 1 }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 11 })
    },
    title: {
      fontSize: Tokens.Text({ value: 3 }),
      flexGrow: Style.FlexFactor({ value: 1 }),
      flexShrink: Style.FlexFactor({ value: 1 })
    }
  }
})
