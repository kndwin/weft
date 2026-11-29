import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AccordionBaseRecipe } from "./accordion.component.recipe.ts"

export const AccordionTuiRecipe = Recipe.makeOverride(
  AccordionBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      border: Tui.Border.Rounded,
      paddingInline: Tokens.Spacing({ value: 2 })
    },
    trigger: {
      justifyContent: Style.Justify.Start,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 1 }),
      states: {
        open: { attributes: [Tui.Attribute.Bold] },
        focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] }
      }
    },
    icon: { color: Tokens.Accent({ value: 9 }) },
    content: { paddingLeft: Tokens.Spacing({ value: 4 }), paddingBottom: Tokens.Spacing({ value: 2 }) }
  }
})
