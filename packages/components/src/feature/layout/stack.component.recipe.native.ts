import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import { StackBaseRecipe } from "./stack.component.recipe.ts"

export const StackNativeRecipe = Recipe.makeOverride(StackBaseRecipe, Native.Target)({})
