import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AccordionRecipe } from "./accordion.component.recipe.ts"

export const AccordionWebRecipe = Recipe.makeOverride(
  AccordionRecipe,
  Web.Target
)({
  base: {
    item: {
      borderBottomWidth: Tokens.Stroke("border"),
      borderBottomStyle: "solid",
      borderBottomColor: Tokens.Colors("border")
    },
    trigger: {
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
    icon: { transitionProperty: "transform" },
    panel: { height: TokenLength.makeCalc`var(--accordion-panel-height)`, transitionProperty: "height" }
  }
})
