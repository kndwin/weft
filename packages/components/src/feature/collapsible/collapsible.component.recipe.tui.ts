import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CollapsibleBaseRecipe } from "./collapsible.component.recipe.ts"

export const CollapsibleTuiRecipe = Recipe.makeOverride(
  CollapsibleBaseRecipe,
  Tui.Target
)({
  base: {
    root: { maxWidth: Tokens.Size.Content },
    trigger: {
      justifyContent: Style.Justify.Start,
      paddingBlock: Tokens.Spacing({ value: 1 }),
      states: {
        open: { attributes: [Tui.Attribute.Bold] },
        focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] }
      }
    },
    icon: { color: Tokens.Accent({ value: 9 }) },
    panel: { paddingLeft: Tokens.Spacing({ value: 4 }) }
  }
})
