import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SectionBaseRecipe } from "./section.component.recipe.ts"

export const SectionNativeRecipe = Recipe.makeOverride(
  SectionBaseRecipe,
  Native.Target
)({
  base: { root: { borderRadius: Tokens.Radius.Container, borderCurve: Native.BorderCurve.Continuous } }
})
