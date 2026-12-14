import * as Recipe from "@weft/design-system/recipe"
import * as Gpui from "@weft/engine-gpui/gpui"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

export const StackGpuiRecipe = Recipe.makeOverride(StackBaseRecipe, Gpui.Target)({})

export const StackItemGpuiRecipe = Recipe.makeOverride(StackItemBaseRecipe, Gpui.Target)({})
