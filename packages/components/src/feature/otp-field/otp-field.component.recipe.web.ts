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
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      borderRadius: Tokens.Radius({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        }
      }
    }
  }
})
