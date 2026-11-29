import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CollapsibleBaseRecipe } from "./collapsible.component.recipe.ts"

export const CollapsibleWebRecipe = Recipe.makeOverride(
  CollapsibleBaseRecipe,
  Web.Target
)({
  base: {
    trigger: {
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
    icon: { transitionProperty: Web.TransitionProperty({ value: ["transform"] }) },
    panel: {
      height: TokenLength.makeCalc`var(--collapsible-panel-height)`,
      transitionProperty: Web.TransitionProperty({ value: ["height"] })
    }
  }
})
