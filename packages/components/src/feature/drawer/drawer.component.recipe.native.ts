import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DrawerBaseRecipe } from "./drawer.component.recipe.ts"

export const DrawerNativeRecipe = Recipe.makeOverride(
  DrawerBaseRecipe,
  Native.Target
)({
  base: {
    backdrop: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      background: TokenColor.makeAlpha({ color: Tokens.BlackA({ value: 12 }), percent: 40 }),
      overflow: Style.Overflow.Hidden,
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    viewport: { flexGrow: Style.FlexFactor({ value: 1 }), justifyContent: Style.Justify.End },
    popup: {
      gap: Tokens.Spacing({ value: 2 }),
      padding: Tokens.Spacing({ value: 4 }),
      borderWidth: Tokens.Stroke.Border,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    },
    title: { fontSize: Tokens.Text({ value: 3 }) },
    handle: { borderRadius: Tokens.Radius.Full }
  },
  variants: {
    side: {
      bottom: {
        popup: {
          borderTopLeftRadius: Tokens.Radius.Container,
          borderTopRightRadius: Tokens.Radius.Container
        }
      },
      right: {
        viewport: { flexDirection: Style.FlexDirection.Row },
        popup: {
          width: Style.Length.Percent({ value: 85 }),
          borderTopLeftRadius: Tokens.Radius.Container,
          borderBottomLeftRadius: Tokens.Radius.Container
        }
      },
      left: {
        viewport: { flexDirection: Style.FlexDirection.Row, justifyContent: Style.Justify.Start },
        popup: {
          width: Style.Length.Percent({ value: 85 }),
          borderTopRightRadius: Tokens.Radius.Container,
          borderBottomRightRadius: Tokens.Radius.Container
        }
      }
    }
  }
})
