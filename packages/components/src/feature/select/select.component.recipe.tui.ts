import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SelectBaseRecipe } from "./select.component.recipe.ts"

export const SelectTuiRecipe = Recipe.makeOverride(
  SelectBaseRecipe,
  Tui.Target
)({
  base: {
    root: { maxWidth: Style.Length.Fill },
    trigger: {
      border: Tui.Border.Rounded,
      states: { focusVisible: { borderColor: Tokens.Accent({ value: 9 }), attributes: [Tui.Attribute.Bold] } }
    },
    popup: { border: Tui.Border.Rounded },
    item: {
      paddingBlock: Style.Length.Zero,
      color: Tokens.Gray({ value: 12 }),
      states: { highlighted: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } }
    }
  }
})
