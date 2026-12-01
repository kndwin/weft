import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DateFieldBaseRecipe } from "./date-field.component.recipe.ts"

export const DateFieldWebRecipe = Recipe.makeOverride(
  DateFieldBaseRecipe,
  Web.Target
)({
  base: {
    input: {
      boxSizing: Web.BoxSizing.BorderBox,
      fontVariantNumeric: Web.FontVariantNumeric.TabularNums,
      borderRadius: Tokens.Radius.Control,
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] }),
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
    popup: {
      borderRadius: Tokens.Radius.Container,
      boxShadow: Tokens.Shadow.Overlay,
      outlineStyle: Web.OutlineStyle.None,
      transformOrigin: Web.Var({ name: "transform-origin" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    }
  }
})
