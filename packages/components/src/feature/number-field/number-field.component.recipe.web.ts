import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NumberFieldBaseRecipe } from "./number-field.component.recipe.ts"

export const NumberFieldWebRecipe = Recipe.makeOverride(
  NumberFieldBaseRecipe,
  Web.Target
)({
  base: {
    label: { cursor: Web.Cursor.EwResize },
    group: {
      borderRadius: Tokens.Radius.Control,
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] })
    },
    input: {
      fontVariantNumeric: Web.FontVariantNumeric.TabularNums,
      outlineStyle: Web.OutlineStyle.None
    },
    step: {
      cursor: Web.Cursor.Pointer,
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        disabled: { cursor: Web.Cursor.NotAllowed }
      }
    }
  }
})
