import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ScrollAreaRecipe } from "./scroll-area.component.recipe.ts"

export const ScrollAreaWebRecipe = Recipe.makeOverride(
  ScrollAreaRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius("control") },
    viewport: { outlineStyle: "none" },
    scrollbar: { transitionProperty: "opacity" },
    thumb: { borderRadius: Tokens.Radius("full") }
  }
})
