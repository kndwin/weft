import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { OtpFieldBaseRecipe } from "./otp-field.component.recipe.ts"

export const OtpFieldNativeRecipe = Recipe.makeOverride(
  OtpFieldBaseRecipe,
  Native.Target
)({
  base: {
    root: { flexDirection: Style.FlexDirection.Row },
    slot: {
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      states: {
        focusVisible: { borderColor: Tokens.Accent({ value: 9 }), borderWidth: Tokens.Stroke.Focus }
      }
    }
  }
})
