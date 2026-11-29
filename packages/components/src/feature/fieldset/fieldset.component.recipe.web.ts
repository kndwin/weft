import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldsetBaseRecipe } from "./fieldset.component.recipe.ts"

export const FieldsetWebRecipe = Recipe.makeOverride(
  FieldsetBaseRecipe,
  Web.Target
)({
  base: {
    root: { boxSizing: Web.BoxSizing.BorderBox, borderRadius: Tokens.Radius.Container }
  }
})
