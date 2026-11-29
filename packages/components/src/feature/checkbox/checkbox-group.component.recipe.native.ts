import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxGroupBaseRecipe } from "./checkbox-group.component.recipe.ts"

export const CheckboxGroupNativeRecipe = Recipe.makeOverride(
  CheckboxGroupBaseRecipe,
  Native.Target
)({ base: { items: { paddingLeft: Tokens.Spacing({ value: 6 }) } } })
