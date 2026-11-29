import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenubarBaseRecipe } from "./menubar.component.recipe.ts"

export const MenubarWebRecipe = Recipe.makeOverride(
  MenubarBaseRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius.Control },
    trigger: {
      borderRadius: Tokens.Radius.Control,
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
