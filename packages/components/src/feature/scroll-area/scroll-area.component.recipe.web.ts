import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ScrollAreaBaseRecipe } from "./scroll-area.component.recipe.ts"

export const ScrollAreaWebRecipe = Recipe.makeOverride(
  ScrollAreaBaseRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius({ value: "control" }) },
    viewport: { outlineStyle: Web.OutlineStyle({ value: "none" }) },
    scrollbar: { transitionProperty: Web.TransitionProperty({ value: ["opacity"] }) },
    thumb: { borderRadius: Tokens.Radius({ value: "full" }) }
  }
})
