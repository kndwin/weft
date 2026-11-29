import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CalendarBaseRecipe } from "./calendar.component.recipe.ts"

export const CalendarTuiRecipe = Recipe.makeOverride(
  CalendarBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      border: Tui.Border.Rounded,
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      paddingBlock: Style.Length.Zero
    },
    nav: { borderWidth: Style.Length.Zero, color: Tokens.Accent({ value: 9 }) },
    weekday: { color: Tokens.Gray({ value: 11 }) },
    day: {
      states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } }
    }
  }
})
