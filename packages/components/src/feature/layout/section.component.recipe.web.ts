import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SectionBaseRecipe } from "./section.component.recipe.ts"

export const SectionWebRecipe = Recipe.makeOverride(
  SectionBaseRecipe,
  Web.Target
)({
  base: { root: { boxSizing: Web.BoxSizing({ value: "border-box" }) } },
  variants: {
    surface: {
      muted: { root: { borderRadius: Tokens.Radius({ value: "control" }) } },
      card: { root: { borderRadius: Tokens.Radius({ value: "container" }) } }
    },
    divided: {
      true: {
        root: {
          borderBottomWidth: Tokens.Stroke({ value: "border" }),
          borderBottomStyle: Style.BorderStyle.Solid,
          borderBottomColor: Tokens.Colors({ value: "border" })
        }
      }
    }
  }
})
