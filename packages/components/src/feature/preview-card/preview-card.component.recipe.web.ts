import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PreviewCardRecipe } from "./preview-card.component.recipe.ts"

export const PreviewCardWebRecipe = Recipe.makeOverride(
  PreviewCardRecipe,
  Web.Target
)({
  base: {
    trigger: {
      textDecorationLine: "underline",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    },
    popup: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("container"),
      boxShadow: Tokens.Shadow("overlay"),
      outlineStyle: "none",
      transformOrigin: "var(--transform-origin)",
      transitionProperty: "opacity, transform",
      states: { starting: { transform: "scale(0.96)" }, ending: { transform: "scale(0.96)" } }
    }
  }
})
