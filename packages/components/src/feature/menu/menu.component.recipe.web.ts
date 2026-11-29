import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenuRecipe } from "./menu.component.recipe.ts"

export const MenuWebRecipe = Recipe.makeOverride(
  MenuRecipe,
  Web.Target
)({
  base: {
    popup: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("overlay"),
      outlineStyle: "none",
      transformOrigin: "var(--transform-origin)",
      transitionProperty: "opacity, transform",
      states: { starting: { transform: "scale(0.96)" }, ending: { transform: "scale(0.96)" } }
    },
    item: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      outlineStyle: "none",
      userSelect: "none",
      states: { disabled: { cursor: "not-allowed" } }
    }
  }
})
