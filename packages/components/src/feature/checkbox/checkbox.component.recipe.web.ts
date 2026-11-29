import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxRecipe } from "./checkbox.component.recipe.ts"

export const CheckboxWebRecipe = Recipe.makeOverride(
  CheckboxRecipe,
  Web.Target
)({
  base: {
    root: { cursor: "pointer" },
    box: {
      display: "inline-grid",
      placeItems: "center",
      borderRadius: Tokens.Radius("check"),
      cursor: "pointer",
      transitionProperty: "background-color, border-color",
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
