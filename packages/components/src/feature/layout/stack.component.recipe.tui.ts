import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

export const StackTuiRecipe = Recipe.makeOverride(StackBaseRecipe, Tui.Target)({})

export const StackItemTuiRecipe = Recipe.makeOverride(StackItemBaseRecipe, Tui.Target)({})
