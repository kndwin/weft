import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CalendarRecipe } from "./calendar.component.recipe.ts"

export const CalendarWebRecipe = Recipe.makeOverride(
  CalendarRecipe,
  Web.Target
)({
  base: {
    nav: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    },
    grid: { borderCollapse: "collapse" },
    day: {
      fontVariantNumeric: "tabular-nums",
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      transitionProperty: "background-color, color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        inRange: { borderRadius: 0 },
        unavailable: { textDecorationLine: "line-through", cursor: "not-allowed" },
        disabled: { cursor: "not-allowed" }
      }
    }
  }
})
