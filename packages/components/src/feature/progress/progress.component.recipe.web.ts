import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ProgressRecipe } from "./progress.component.recipe.ts"

export const ProgressWebRecipe = Recipe.makeOverride(
  ProgressRecipe,
  Web.Target
)({
  base: {
    value: { fontVariantNumeric: "tabular-nums" },
    track: { borderRadius: Tokens.Radius("full") },
    indicator: { borderRadius: Tokens.Radius("full"), transitionProperty: "width" }
  }
})
