import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenuBaseRecipe } from "./menu.component.recipe.ts"

export const MenuWebRecipe = Recipe.makeOverride(
  MenuBaseRecipe,
  Web.Target
)({
  base: {
    popup: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      borderRadius: Tokens.Radius({ value: "control" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      transformOrigin: Web.Var({ name: "transform-origin" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    },
    item: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      userSelect: Web.UserSelect({ value: "none" }),
      states: { disabled: { cursor: Web.Cursor({ value: "not-allowed" }) } }
    }
  }
})
