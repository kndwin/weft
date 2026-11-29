import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToggleGroupRecipe } from "./toggle-group.component.recipe.ts"

export const ToggleGroupWebRecipe = Recipe.makeOverride(
  ToggleGroupRecipe,
  Web.Target
)({ base: { root: { borderRadius: Tokens.Radius("control") } } })
