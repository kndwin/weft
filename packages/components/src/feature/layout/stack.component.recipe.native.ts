import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import { StackBaseRecipe } from "./stack.component.recipe.ts"

export const StackNativeRecipe = Recipe.makeOverride(StackBaseRecipe, Native.Target)({})
