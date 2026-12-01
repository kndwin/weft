import * as Recipe from "@weft/design-system/recipe"
import * as Web from "@weft/engine-html-css/web"
import * as Tokens from "../token/contract.token.ts"
import { PopupScrollBaseRecipe } from "./popup-scroll.component.recipe.ts"

export const PopupScrollWebRecipe = Recipe.makeOverride(
  PopupScrollBaseRecipe,
  Web.Target
)({
  base: {
    viewport: { outlineStyle: Web.OutlineStyle.None },
    scrollbar: { transitionProperty: Web.TransitionProperty({ value: ["opacity"] }) },
    thumb: { borderRadius: Tokens.Radius.Full }
  }
})
