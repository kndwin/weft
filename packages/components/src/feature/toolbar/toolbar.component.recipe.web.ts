import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToolbarBaseRecipe } from "./toolbar.component.recipe.ts"

export const ToolbarWebRecipe = Recipe.makeOverride(
  ToolbarBaseRecipe,
  Web.Target
)({
  base: { root: { borderRadius: Tokens.Radius({ value: "control" }), boxShadow: Tokens.Shadow({ value: "control" }) } }
})
