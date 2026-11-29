import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ProgressBaseRecipe } from "./progress.component.recipe.ts"

export const ProgressWebRecipe = Recipe.makeOverride(
  ProgressBaseRecipe,
  Web.Target
)({
  base: {
    value: { fontVariantNumeric: Web.FontVariantNumeric({ value: "tabular-nums" }) },
    track: { borderRadius: Tokens.Radius({ value: "full" }) },
    indicator: {
      borderRadius: Tokens.Radius({ value: "full" }),
      transitionProperty: Web.TransitionProperty({ value: ["width"] })
    }
  }
})
