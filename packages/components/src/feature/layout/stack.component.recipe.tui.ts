import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { StackBaseRecipe } from "./stack.component.recipe.ts"

export const StackTuiRecipe = Recipe.makeOverride(StackBaseRecipe, Tui.Target)({})
