import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ComboboxBaseRecipe } from "./combobox.component.recipe.ts"

export const ComboboxWebRecipe = Recipe.makeOverride(
  ComboboxBaseRecipe,
  Web.Target
)({
  base: {
    group: {
      boxSizing: Web.BoxSizing.BorderBox,
      paddingInlineStart: Tokens.Spacing({ value: 3 }),
      borderRadius: Tokens.Radius.Control,
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] })
    },
    input: { outlineStyle: Web.OutlineStyle.None },
    button: {
      cursor: Web.Cursor.Pointer,
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineColor: Tokens.Accent({ value: 8 })
        }
      }
    },
    popup: {
      boxSizing: Web.BoxSizing.BorderBox,
      width: TokenLength.makeCalc`var(--anchor-width)`,
      overflowY: Style.Overflow.Auto,
      borderRadius: Tokens.Radius.Control,
      boxShadow: Tokens.Shadow.Overlay,
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.98 }) }, ending: { transform: Web.Scale({ value: 0.98 }) } }
    },
    item: {
      borderRadius: Tokens.Radius.Control,
      cursor: Web.Cursor.Pointer,
      states: { disabled: { cursor: Web.Cursor.NotAllowed } }
    }
  }
})
