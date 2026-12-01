import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenuBaseRecipe } from "./menu.component.recipe.ts"

export const MenuTuiRecipe = Recipe.makeOverride(
  MenuBaseRecipe,
  Tui.Target
)({
  base: {
    popup: { border: Tui.Border.Rounded },
    item: {
      paddingBlock: Tokens.Spacing({ value: 1 }),
      states: { highlighted: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } }
    }
  }
})
