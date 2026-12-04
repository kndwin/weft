import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import { CheckboxTuiRecipe as CheckboxBase } from "@weft/components/checkbox-tui-recipe"
import { Tokens } from "@weft/components/tokens"

export const CheckboxTuiRecipe = Recipe.makeForTheme(
  CheckboxBase,
  "wispr-flow",
  Tui.Target
)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } }
    },
    box: {
      color: Tokens.Gray({ value: 11 }),
      states: { checked: { color: Tokens.Accent({ value: 9 }), attributes: [Tui.Attribute.Bold] } }
    },
    indicator: {
      display: Style.Display.None,
      states: { checked: { display: Style.Display.Block }, indeterminate: { display: Style.Display.Block } }
    }
  }
})
