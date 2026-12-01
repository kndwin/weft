import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as TokenLength from "@weft/design-system/token-length"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CollapsibleBaseRecipe } from "./collapsible.component.recipe.ts"

export const CollapsibleWebRecipe = Recipe.makeOverride(
  CollapsibleBaseRecipe,
  Web.Target
)({
  base: {
    trigger: {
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
    icon: { transitionProperty: Web.TransitionProperty({ value: ["transform"] }) },
    panel: {
      height: TokenLength.makeCalc`var(--collapsible-panel-height)`,
      transitionProperty: Web.TransitionProperty({ value: ["height"] })
    }
  }
})
