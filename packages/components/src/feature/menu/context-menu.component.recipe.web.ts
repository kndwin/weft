import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ContextMenuBaseRecipe } from "./context-menu.component.recipe.ts"

export const ContextMenuWebRecipe = Recipe.makeOverride(
  ContextMenuBaseRecipe,
  Web.Target
)({
  base: {
    area: {
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Tokens.Radius.Container,
      userSelect: Web.UserSelect.None
    }
  }
})
