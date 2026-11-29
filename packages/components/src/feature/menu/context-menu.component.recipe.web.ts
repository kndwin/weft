import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ContextMenuRecipe } from "./context-menu.component.recipe.ts"

export const ContextMenuWebRecipe = Recipe.makeOverride(
  ContextMenuRecipe,
  Web.Target
)({ base: { area: { boxSizing: "border-box", borderRadius: Tokens.Radius("container"), userSelect: "none" } } })
