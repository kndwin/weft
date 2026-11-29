import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldsetRecipe } from "./fieldset.component.recipe.ts"

export const FieldsetWebRecipe = Recipe.makeOverride(
  FieldsetRecipe,
  Web.Target
)({ base: { root: { boxSizing: "border-box", borderRadius: Tokens.Radius("container") } } })
