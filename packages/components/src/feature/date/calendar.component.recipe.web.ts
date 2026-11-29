import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CalendarBaseRecipe } from "./calendar.component.recipe.ts"

export const CalendarWebRecipe = Recipe.makeOverride(
  CalendarBaseRecipe,
  Web.Target
)({
  base: {
    nav: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    },
    grid: { borderCollapse: Web.BorderCollapse({ value: "collapse" }) },
    day: {
      fontVariantNumeric: Web.FontVariantNumeric({ value: "tabular-nums" }),
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        inRange: { borderRadius: Style.Length.Zero },
        unavailable: {
          textDecorationLine: Style.TextDecoration.LineThrough,
          cursor: Web.Cursor({ value: "not-allowed" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    }
  }
})
