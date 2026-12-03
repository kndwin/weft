import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

export const StackNativeRecipe = Recipe.makeOverride(StackBaseRecipe, Native.Target)({})

export const StackItemNativeRecipe = Recipe.makeOverride(StackItemBaseRecipe, Native.Target)({})
