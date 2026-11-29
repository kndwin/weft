import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToastRecipe } from "./toast.component.recipe.ts"

export const ToastWebRecipe = Recipe.makeOverride(
  ToastRecipe,
  Web.Target
)({
  base: {
    viewport: { position: "fixed" },
    root: {
      boxSizing: "border-box",
      paddingInlineEnd: Tokens.Spacing(8),
      borderLeftWidth: Tokens.Spacing(1),
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("overlay"),
      transitionProperty: "opacity, transform",
      states: {
        starting: { transform: "translateY(25%)" },
        ending: { transform: "translateX(25%)" },
        success: { borderLeftColor: Tokens.Colors("accent") },
        error: { borderLeftColor: Tokens.Colors("danger") }
      }
    }
  }
})
