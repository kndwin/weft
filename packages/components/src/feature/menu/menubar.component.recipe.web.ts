import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenubarBaseRecipe } from "./menubar.component.recipe.ts"

export const MenubarWebRecipe = Recipe.makeOverride(
  MenubarBaseRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius({ value: "control" }) },
    trigger: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    }
  }
})
