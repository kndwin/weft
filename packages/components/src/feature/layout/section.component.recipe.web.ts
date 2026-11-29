import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SectionRecipe } from "./section.component.recipe.ts"

export const SectionWebRecipe = Recipe.makeOverride(
  SectionRecipe,
  Web.Target
)({
  base: { root: { boxSizing: "border-box" } },
  variants: {
    surface: {
      muted: { root: { borderRadius: Tokens.Radius("control") } },
      card: { root: { borderRadius: Tokens.Radius("container") } }
    },
    divided: {
      true: {
        root: {
          borderBottomWidth: Tokens.Stroke("border"),
          borderBottomStyle: "solid",
          borderBottomColor: Tokens.Colors("border")
        }
      }
    }
  }
})
