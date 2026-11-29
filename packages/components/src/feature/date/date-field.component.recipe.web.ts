import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DateFieldRecipe } from "./date-field.component.recipe.ts"

export const DateFieldWebRecipe = Recipe.makeOverride(
  DateFieldRecipe,
  Web.Target
)({
  base: {
    input: {
      boxSizing: "border-box",
      fontVariantNumeric: "tabular-nums",
      borderRadius: Tokens.Radius("control"),
      transitionProperty: "border-color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    },
    trigger: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    },
    popup: {
      borderRadius: Tokens.Radius("container"),
      boxShadow: Tokens.Shadow("overlay"),
      outlineStyle: "none",
      transformOrigin: "var(--transform-origin)",
      transitionProperty: "opacity, transform",
      states: { starting: { transform: "scale(0.96)" }, ending: { transform: "scale(0.96)" } }
    }
  }
})
