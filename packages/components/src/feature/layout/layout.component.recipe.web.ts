import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import {
  LayoutBaseRecipe,
  LayoutHeaderBaseRecipe,
  LayoutPanelBaseRecipe,
  LayoutContentBaseRecipe,
  LayoutFooterBaseRecipe
} from "./layout.component.recipe.ts"

export const LayoutWebRecipe = Recipe.makeOverride(
  LayoutBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      display: Web.Display({ value: "grid" }),
      gridTemplateColumns: Web.GridTemplate({
        value: [Style.Length.Auto, Web.MinMax({ min: Style.Length.Zero, max: Web.Fr({ value: 1 }) }), Style.Length.Auto]
      }),
      gridTemplateRows: Web.GridTemplate({ value: [Style.Length.Auto, Web.Fr({ value: 1 }), Style.Length.Auto] }),
      gridTemplateAreas: Web.GridAreas({
        value: [
          ["header", "header", "header"],
          ["start", "content", "end"],
          ["footer", "footer", "footer"]
        ]
      }),
      minHeight: Web.Vh({ value: 100 }),
      media: {
        narrow: {
          gridTemplateColumns: Web.GridTemplate({
            value: [Web.MinMax({ min: Style.Length.Zero, max: Web.Fr({ value: 1 }) })]
          }),
          gridTemplateRows: Web.GridTemplate({ value: [Style.Length.Auto] }),
          gridTemplateAreas: Web.GridAreas({ value: [["header"], ["start"], ["content"], ["end"], ["footer"]] })
        }
      }
    }
  }
})

export const LayoutHeaderWebRecipe = Recipe.makeOverride(
  LayoutHeaderBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      gridArea: Web.GridArea({ value: "header" }),
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      position: Web.Position({ value: "sticky" }),
      zIndex: Web.ZIndex({ value: 10 }),
      borderBottomWidth: Tokens.Stroke({ value: "border" }),
      media: {
        narrow: {
          flexWrap: Style.FlexWrap.Wrap,
          rowGap: Tokens.Spacing({ value: 2 }),
          height: Style.Length.Auto,
          minHeight: Tokens.Size({ value: "header" }),
          paddingInline: Tokens.Spacing({ value: 4 }),
          paddingBlock: Tokens.Spacing({ value: 2 }),
          position: Web.Position({ value: "static" })
        }
      }
    }
  }
})

export const LayoutPanelWebRecipe = Recipe.makeOverride(
  LayoutPanelBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      position: Web.Position({ value: "sticky" }),
      alignSelf: Web.Align({ value: "start" }),
      maxHeight: TokenLength.makeCalc`100vh - ${Tokens.Size({ value: "header" })}`,
      overflowY: Style.Overflow.Auto,
      media: {
        narrow: {
          position: Web.Position({ value: "static" }),
          maxHeight: Style.Length.NoLimit,
          width: Style.Length.Auto,
          padding: Tokens.Spacing({ value: 4 })
        }
      }
    }
  },
  variants: {
    side: {
      start: {
        root: { gridArea: Web.GridArea({ value: "start" }), borderRightWidth: Tokens.Stroke({ value: "border" }) }
      },
      end: {
        root: {
          gridArea: Web.GridArea({ value: "end" }),
          borderLeftWidth: Tokens.Stroke({ value: "border" }),
          media: { narrow: { borderLeftWidth: Style.Length.Zero, borderTopWidth: Tokens.Stroke({ value: "border" }) } }
        }
      }
    }
  }
})

export const LayoutContentWebRecipe = Recipe.makeOverride(
  LayoutContentBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      gridArea: Web.GridArea({ value: "content" }),
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      media: { narrow: { paddingInline: Tokens.Spacing({ value: 4 }), paddingBlock: Tokens.Spacing({ value: 6 }) } }
    }
  }
})

export const LayoutFooterWebRecipe = Recipe.makeOverride(
  LayoutFooterBaseRecipe,
  Web.Target
)({
  base: { root: { gridArea: Web.GridArea({ value: "footer" }), borderTopWidth: Tokens.Stroke({ value: "border" }) } }
})
