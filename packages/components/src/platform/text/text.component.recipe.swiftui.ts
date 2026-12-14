import * as Recipe from "@weft/design-system/recipe"
import * as SwiftUI from "@weft/engine-swiftui/swiftui"
import { TextBaseRecipe } from "./text.component.recipe.ts"

export const TextSwiftUIRecipe = Recipe.makeOverride(TextBaseRecipe, SwiftUI.Target)({})
