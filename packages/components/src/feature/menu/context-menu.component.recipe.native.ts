import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ContextMenuBaseRecipe } from "./context-menu.component.recipe.ts"

export const ContextMenuNativeRecipe = Recipe.makeOverride(
  ContextMenuBaseRecipe,
  Native.Target
)({
  base: { area: { borderRadius: Tokens.Radius.Container, borderCurve: Native.BorderCurve.Continuous } }
})
