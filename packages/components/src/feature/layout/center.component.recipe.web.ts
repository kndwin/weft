import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import { CenterBaseRecipe } from "./center.component.recipe.ts"

export const CenterWebRecipe = Recipe.makeOverride(
  CenterBaseRecipe,
  Web.Target
)({ base: { root: { display: Web.Display.Grid, placeItems: Web.PlaceItems.Center } } })
