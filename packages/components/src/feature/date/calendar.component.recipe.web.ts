import * as Style from "@weft/design-system/style"
import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CalendarBaseRecipe } from "./calendar.component.recipe.ts"

export const CalendarWebRecipe = Recipe.makeOverride(
  CalendarBaseRecipe,
  Web.Target
)({
  base: {
    nav: {
      borderRadius: Tokens.Radius.Control,
      cursor: Web.Cursor.Pointer,
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        disabled: { cursor: Web.Cursor.NotAllowed }
      }
    },
    grid: { borderCollapse: Web.BorderCollapse.Collapse },
    day: {
      fontVariantNumeric: Web.FontVariantNumeric.TabularNums,
      borderRadius: Tokens.Radius.Control,
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        inRange: { borderRadius: Style.Length.Zero },
        unavailable: {
          textDecorationLine: Style.TextDecoration.LineThrough,
          cursor: Web.Cursor.NotAllowed
        },
        disabled: { cursor: Web.Cursor.NotAllowed }
      }
    }
  }
})
