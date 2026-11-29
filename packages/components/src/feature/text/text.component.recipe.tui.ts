import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { TextRecipe } from "./text.component.recipe.ts"

export const TextTuiRecipe = Recipe.makeOverride(TextRecipe, Tui.Target)({})
