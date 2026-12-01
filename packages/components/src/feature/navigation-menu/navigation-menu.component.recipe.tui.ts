import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NavigationMenuBaseRecipe } from "./navigation-menu.component.recipe.ts"

export const NavigationMenuTuiRecipe = Recipe.makeOverride(
  NavigationMenuBaseRecipe,
  Tui.Target
)({
  base: {
    link: {
      paddingBlock: Tokens.Spacing({ value: 1 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: { focusVisible: { attributes: [Tui.Attribute.Underline] } }
    }
  }
})
