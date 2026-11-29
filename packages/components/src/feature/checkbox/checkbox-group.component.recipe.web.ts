import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxGroupRecipe } from "./checkbox-group.component.recipe.ts"

export const CheckboxGroupWebRecipe = Recipe.makeOverride(
  CheckboxGroupRecipe,
  Web.Target
)({ base: { items: { paddingInlineStart: Tokens.Spacing(6) } } })
