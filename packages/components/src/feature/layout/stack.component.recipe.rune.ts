import * as Recipe from "@weft/design-system/recipe"
import * as Rune from "@weft/engine-rune/rune"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

export const StackRuneRecipe = Recipe.makeOverride(StackBaseRecipe, Rune.Target)({})

export const StackItemRuneRecipe = Recipe.makeOverride(StackItemBaseRecipe, Rune.Target)({})
