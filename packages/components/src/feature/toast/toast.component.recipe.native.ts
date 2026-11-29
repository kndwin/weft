import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToastBaseRecipe } from "./toast.component.recipe.ts"

export const ToastNativeRecipe = Recipe.makeOverride(
  ToastBaseRecipe,
  Native.Target
)({
  base: {
    viewport: {
      right: Style.Length.Zero,
      bottom: Style.Length.Zero,
      width: Style.Length.Fill,
      flexDirection: Style.FlexDirection.Column
    },
    root: {
      paddingRight: Tokens.Spacing({ value: 8 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay,
      states: {
        success: { borderColor: Tokens.Accent({ value: 7 }) },
        error: { borderColor: Tokens.Danger({ value: 7 }) }
      }
    }
  }
})
