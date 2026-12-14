import * as Recipe from "@weft/design-system/recipe"
import * as Rune from "@weft/engine-rune/rune"
import { TextBaseRecipe } from "./text.component.recipe.ts"

export const TextRuneRecipe = Recipe.makeOverride(TextBaseRecipe, Rune.Target)({})
