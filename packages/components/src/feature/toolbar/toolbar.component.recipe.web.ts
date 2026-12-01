import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToolbarBaseRecipe } from "./toolbar.component.recipe.ts"

export const ToolbarWebRecipe = Recipe.makeOverride(
  ToolbarBaseRecipe,
  Web.Target
)({
  base: { root: { borderRadius: Tokens.Radius.Control, boxShadow: Tokens.Shadow.Control } }
})
