import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../token/contract.token.ts"
import { ButtonRecipe } from "./button.component.recipe.ts"

export const ButtonWebRecipe = Recipe.makeOverride(
  ButtonRecipe,
  Web.Target
)({
  base: {
    root: {
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("control"),
      cursor: "pointer",
      transitionProperty: "background-color, color, border-color",
      states: {
        disabled: { cursor: "not-allowed" },
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    }
  },
  variants: { tone: { ghost: { root: { boxShadow: "none" } } } }
})
