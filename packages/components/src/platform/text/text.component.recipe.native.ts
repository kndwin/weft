import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../token/contract.token.ts"
import { TextBaseRecipe } from "./text.component.recipe.ts"

export const TextNativeRecipe = Recipe.makeOverride(
  TextBaseRecipe,
  Native.Target
)({ base: { root: { fontFamily: Tokens.Font.Body } } })
