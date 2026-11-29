import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { GridRecipe, GridSpanRecipe } from "./grid.component.recipe.ts"

const columns = (n: number) => ({ root: { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` } })

export const GridWebRecipe = Recipe.makeOverride(
  GridRecipe,
  Web.Target
)({
  base: { root: { display: "grid" } },
  variants: {
    columns: {
      "1": columns(1),
      "2": columns(2),
      "3": columns(3),
      "4": columns(4),
      "5": columns(5),
      auto: { root: { gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${Tokens.Size("column")}), 1fr))` } }
    },
    stack: { true: { root: { media: { narrow: { gridTemplateColumns: "minmax(0, 1fr)" } } } } }
  }
})

export const GridSpanWebRecipe = Recipe.makeOverride(
  GridSpanRecipe,
  Web.Target
)({
  variants: {
    span: {
      "1": { root: { gridColumn: "span 1" } },
      "2": { root: { gridColumn: "span 2" } },
      "3": { root: { gridColumn: "span 3" } },
      "4": { root: { gridColumn: "span 4" } },
      full: { root: { gridColumn: "1 / -1" } }
    }
  }
})
