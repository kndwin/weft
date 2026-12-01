import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { VirtualListBaseRecipe } from "./virtual-list.component.recipe.ts"

export const VirtualListTuiRecipe = Recipe.makeOverride(
  VirtualListBaseRecipe,
  Tui.Target
)({
  base: {
    viewport: {
      maxWidth: Style.Length.Fill,
      border: Tui.Border.Rounded,
      states: { focusVisible: { borderColor: Tokens.Accent({ value: 9 }) } }
    },
    list: { color: Tokens.Gray({ value: 9 }) },
    item: { paddingInline: Tokens.Spacing({ value: 2 }) }
  }
})
