import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldsetBaseRecipe } from "./fieldset.component.recipe.ts"

export const FieldsetNativeRecipe = Recipe.makeOverride(
  FieldsetBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      background: Tokens.Gray({ value: 2 }),
      gap: Tokens.Spacing({ value: 3 }),
      padding: Tokens.Spacing({ value: 3 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    }
  }
})
