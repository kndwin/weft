import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FileDropBaseRecipe } from "./file-drop.component.recipe.ts"

export const FileDropWebRecipe = Recipe.makeOverride(
  FileDropBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Tokens.Radius.Container,
      transitionProperty: Web.TransitionProperty({ value: ["border-color", "background-color"] })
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
    }
  }
})
