import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import {
  LayoutRecipe,
  LayoutHeaderRecipe,
  LayoutPanelRecipe,
  LayoutContentRecipe,
  LayoutFooterRecipe
} from "./layout.component.recipe.ts"

export const LayoutWebRecipe = Recipe.makeOverride(
  LayoutRecipe,
  Web.Target
)({
  base: {
    root: {
      display: "grid",
      gridTemplateColumns: "auto minmax(0, 1fr) auto",
      gridTemplateRows: "auto 1fr auto",
      gridTemplateAreas: `"header header header" "start content end" "footer footer footer"`,
      minHeight: "100vh",
      media: {
        narrow: {
          gridTemplateColumns: "minmax(0, 1fr)",
          gridTemplateRows: "auto",
          gridTemplateAreas: `"header" "start" "content" "end" "footer"`
        }
      }
    }
  }
})

export const LayoutHeaderWebRecipe = Recipe.makeOverride(
  LayoutHeaderRecipe,
  Web.Target
)({
  base: {
    root: {
      gridArea: "header",
      boxSizing: "border-box",
      position: "sticky",
      zIndex: 10,
      borderBottomWidth: Tokens.Stroke("border"),
      media: {
        narrow: {
          flexWrap: "wrap",
          rowGap: Tokens.Spacing(2),
          height: "auto",
          minHeight: Tokens.Size("header"),
          paddingInline: Tokens.Spacing(4),
          paddingBlock: Tokens.Spacing(2),
          position: "static"
        }
      }
    }
  }
})

export const LayoutPanelWebRecipe = Recipe.makeOverride(
  LayoutPanelRecipe,
  Web.Target
)({
  base: {
    root: {
      boxSizing: "border-box",
      position: "sticky",
      alignSelf: "start",
      maxHeight: TokenLength.makeCalc`100vh - ${Tokens.Size("header")}`,
      overflowY: "auto",
      media: { narrow: { position: "static", maxHeight: "none", width: "auto", padding: Tokens.Spacing(4) } }
    }
  },
  variants: {
    side: {
      start: { root: { gridArea: "start", borderRightWidth: Tokens.Stroke("border") } },
      end: {
        root: {
          gridArea: "end",
          borderLeftWidth: Tokens.Stroke("border"),
          media: { narrow: { borderLeftWidth: 0, borderTopWidth: Tokens.Stroke("border") } }
        }
      }
    }
  }
})

export const LayoutContentWebRecipe = Recipe.makeOverride(
  LayoutContentRecipe,
  Web.Target
)({
  base: {
    root: {
      gridArea: "content",
      boxSizing: "border-box",
      media: { narrow: { paddingInline: Tokens.Spacing(4), paddingBlock: Tokens.Spacing(6) } }
    }
  }
})

export const LayoutFooterWebRecipe = Recipe.makeOverride(
  LayoutFooterRecipe,
  Web.Target
)({ base: { root: { gridArea: "footer", borderTopWidth: Tokens.Stroke("border") } } })
