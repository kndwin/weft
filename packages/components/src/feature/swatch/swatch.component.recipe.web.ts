import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SwatchBaseRecipe } from "./swatch.component.recipe.ts"

export const SwatchWebRecipe = Recipe.makeOverride(
  SwatchBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      display: Web.Display({ value: "inline-block" }),
      verticalAlign: Web.VerticalAlign({ value: "middle" }),
      borderRadius: Tokens.Radius({ value: "avatarSquare" })
    }
  },
  variants: { round: { true: { root: { borderRadius: Tokens.Radius({ value: "full" }) } } } }
})
