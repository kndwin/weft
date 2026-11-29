import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { OtpFieldBaseRecipe } from "./otp-field.component.recipe.ts"

export const OtpFieldWebRecipe = Recipe.makeOverride(
  OtpFieldBaseRecipe,
  Web.Target
)({
  base: {
    slot: {
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Tokens.Radius.Control,
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        }
      }
    }
  }
})
