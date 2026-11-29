import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenuBaseRecipe } from "./menu.component.recipe.ts"

export const MenuTuiRecipe = Recipe.makeOverride(
  MenuBaseRecipe,
  Tui.Target
)({
  base: {
    popup: { border: Tui.Border.Rounded },
    item: { paddingBlock: Tokens.Spacing({ value: 1 }) }
  }
})
