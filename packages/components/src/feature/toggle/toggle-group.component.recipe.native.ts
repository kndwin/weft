import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToggleGroupBaseRecipe } from "./toggle-group.component.recipe.ts"

export const ToggleGroupNativeRecipe = Recipe.makeOverride(
  ToggleGroupBaseRecipe,
  Native.Target
)({ base: { root: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous } } })
