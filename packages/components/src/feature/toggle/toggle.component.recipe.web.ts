import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToggleRecipe } from "./toggle.component.recipe.ts"

export const ToggleWebRecipe = Recipe.makeOverride(
  ToggleRecipe,
  Web.Target
)({
  base: {
    root: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      transitionProperty: "background-color, color",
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
