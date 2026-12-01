import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DateFieldBaseRecipe } from "./date-field.component.recipe.ts"

export const DateFieldTuiRecipe = Recipe.makeOverride(
  DateFieldBaseRecipe,
  Tui.Target
)({
  base: {
    root: { maxWidth: Style.Length.Fill, gap: Style.Length.Zero },
    label: { attributes: [Tui.Attribute.Bold] },
    group: { gap: Style.Length.Zero },
    input: {
      height: Style.Length.Auto,
      border: Tui.Border.Rounded,
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: { focusVisible: { borderColor: Tokens.Accent({ value: 9 }) } }
    },
    trigger: {
      width: Style.Length.Auto,
      height: Style.Length.Auto,
      border: Tui.Border.Rounded,
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: { open: { borderColor: Tokens.Accent({ value: 9 }), color: Tokens.Accent({ value: 9 }) } }
    },
    popup: { border: Tui.Border.Rounded, paddingBlock: Style.Length.Zero, paddingInline: Tokens.Spacing({ value: 2 }) }
  }
})
