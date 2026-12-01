import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import { TextBaseRecipe } from "./text.component.recipe.ts"

export const TextTuiRecipe = Recipe.makeOverride(TextBaseRecipe, Tui.Target)({})
