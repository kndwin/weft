import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldBaseRecipe } from "./field.component.recipe.ts"

export const FieldNativeRecipe = Recipe.makeOverride(
  FieldBaseRecipe,
  Native.Target
)({
  base: { label: { fontWeight: Tokens.Weight.Semibold } }
})
