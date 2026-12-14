import * as Recipe from "@weft/design-system/recipe"
import * as Gpui from "@weft/engine-gpui/gpui"
import * as Tokens from "../token/contract.token.ts"
import { TextBaseRecipe } from "./text.component.recipe.ts"

export const TextGpuiRecipe = Recipe.makeOverride(
  TextBaseRecipe,
  Gpui.Target
)({ base: { root: { fontFamily: Tokens.Font.Body } } })
