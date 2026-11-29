import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToolbarRecipe } from "./toolbar.component.recipe.ts"

export const ToolbarWebRecipe = Recipe.makeOverride(
  ToolbarRecipe,
  Web.Target
)({ base: { root: { borderRadius: Tokens.Radius("control"), boxShadow: Tokens.Shadow("control") } } })
