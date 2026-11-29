import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DialogRecipe } from "./dialog.component.recipe.ts"

export const DialogWebRecipe = Recipe.makeOverride(
  DialogRecipe,
  Web.Target
)({
  base: {
    backdrop: { position: "fixed", transitionProperty: "opacity" },
    viewport: { position: "fixed", display: "grid", placeItems: "center", overflowY: "auto" },
    popup: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("container"),
      boxShadow: Tokens.Shadow("overlay"),
      outlineStyle: "none",
      transitionProperty: "opacity, transform",
      states: { starting: { transform: "scale(0.96)" }, ending: { transform: "scale(0.96)" } }
    },
    header: { paddingInlineEnd: Tokens.Spacing(6) }
  }
})
