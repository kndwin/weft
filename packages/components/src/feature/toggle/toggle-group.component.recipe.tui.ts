import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToggleGroupBaseRecipe } from "./toggle-group.component.recipe.ts"

export const ToggleGroupTuiRecipe = Recipe.makeOverride(
  ToggleGroupBaseRecipe,
  Tui.Target
)({ base: { root: { border: Tui.Border.Rounded, padding: Tokens.Spacing({ value: 1 }) } } })
