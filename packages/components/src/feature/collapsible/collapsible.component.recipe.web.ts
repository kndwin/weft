import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CollapsibleRecipe } from "./collapsible.component.recipe.ts"

export const CollapsibleWebRecipe = Recipe.makeOverride(
  CollapsibleRecipe,
  Web.Target
)({
  base: {
    trigger: {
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
    icon: { transitionProperty: "transform" },
    panel: { height: TokenLength.makeCalc`var(--collapsible-panel-height)`, transitionProperty: "height" }
  }
})
