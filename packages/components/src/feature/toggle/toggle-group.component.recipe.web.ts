import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToggleGroupBaseRecipe } from "./toggle-group.component.recipe.ts"

export const ToggleGroupWebRecipe = Recipe.makeOverride(
  ToggleGroupBaseRecipe,
  Web.Target
)({ base: { root: { borderRadius: Tokens.Radius({ value: "control" }) } } })
