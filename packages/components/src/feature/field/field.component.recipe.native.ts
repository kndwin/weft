import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldBaseRecipe } from "./field.component.recipe.ts"

export const FieldNativeRecipe = Recipe.makeOverride(
  FieldBaseRecipe,
  Native.Target
)({
  base: { label: { fontWeight: Tokens.Weight.Semibold } }
})
