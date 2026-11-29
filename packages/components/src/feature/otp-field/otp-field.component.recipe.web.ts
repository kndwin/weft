import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { OtpFieldRecipe } from "./otp-field.component.recipe.ts"

export const OtpFieldWebRecipe = Recipe.makeOverride(
  OtpFieldRecipe,
  Web.Target
)({
  base: {
    slot: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("control"),
      transitionProperty: "border-color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    }
  }
})
