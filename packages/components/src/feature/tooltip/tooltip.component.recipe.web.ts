import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { TooltipBaseRecipe } from "./tooltip.component.recipe.ts"

export const TooltipWebRecipe = Recipe.makeOverride(
  TooltipBaseRecipe,
  Web.Target
)({ base: { popup: { borderRadius: Tokens.Radius({ value: "control" }) } } })
