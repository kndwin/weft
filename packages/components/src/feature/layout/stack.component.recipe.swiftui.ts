import * as Recipe from "@weft/design-system/recipe"
import * as SwiftUI from "@weft/engine-swiftui/swiftui"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

export const StackSwiftUIRecipe = Recipe.makeOverride(StackBaseRecipe, SwiftUI.Target)({})

export const StackItemSwiftUIRecipe = Recipe.makeOverride(StackItemBaseRecipe, SwiftUI.Target)({})
