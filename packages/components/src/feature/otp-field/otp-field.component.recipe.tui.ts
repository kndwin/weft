import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { OtpFieldBaseRecipe } from "./otp-field.component.recipe.ts"

export const OtpFieldTuiRecipe = Recipe.makeOverride(
  OtpFieldBaseRecipe,
  Tui.Target
)({
  base: {
    slot: {
      border: Tui.Border.Rounded,
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: {
        focusVisible: { borderColor: Tokens.Accent({ value: 9 }), attributes: [Tui.Attribute.Bold] }
      }
    }
  }
})
