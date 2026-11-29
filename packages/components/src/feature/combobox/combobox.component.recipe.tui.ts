import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ComboboxBaseRecipe } from "./combobox.component.recipe.ts"

export const ComboboxTuiRecipe = Recipe.makeOverride(
  ComboboxBaseRecipe,
  Tui.Target
)({
  base: {
    root: { maxWidth: Style.Length.Fill, gap: Style.Length.Zero },
    label: { attributes: [Tui.Attribute.Bold] },
    group: { border: Tui.Border.Rounded, paddingInline: Tokens.Spacing({ value: 3 }) },
    button: { width: Tokens.Spacing({ value: 4 }) },
    popup: { border: Tui.Border.Rounded },
    empty: { paddingBlock: Style.Length.Zero },
    item: {
      paddingBlock: Style.Length.Zero,
      color: Tokens.Gray({ value: 12 }),
      states: {
        highlighted: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast },
        selected: { fontWeight: Tokens.Weight.Semibold }
      }
    }
  }
})
