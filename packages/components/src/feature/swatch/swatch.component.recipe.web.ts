import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SwatchRecipe } from "./swatch.component.recipe.ts"

export const SwatchWebRecipe = Recipe.makeOverride(
  SwatchRecipe,
  Web.Target
)({
  base: { root: { display: "inline-block", verticalAlign: "middle", borderRadius: Tokens.Radius("avatarSquare") } },
  variants: { round: { true: { root: { borderRadius: Tokens.Radius("full") } } } }
})
