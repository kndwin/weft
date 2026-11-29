import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { InputRecipe } from "./input.component.recipe.ts"

export const InputWebRecipe = Recipe.makeOverride(
  InputRecipe,
  Web.Target
)({
  base: {
    root: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("control"),
      transitionProperty: "border-color, box-shadow",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    }
  }
})
