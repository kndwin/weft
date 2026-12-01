import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import { StackBaseRecipe } from "./stack.component.recipe.ts"

export const StackTuiRecipe = Recipe.makeOverride(StackBaseRecipe, Tui.Target)({})
