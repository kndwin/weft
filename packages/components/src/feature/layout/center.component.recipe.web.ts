import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import { CenterRecipe } from "./center.component.recipe.ts"

export const CenterWebRecipe = Recipe.makeOverride(
  CenterRecipe,
  Web.Target
)({ base: { root: { display: "grid", placeItems: "center" } } })
