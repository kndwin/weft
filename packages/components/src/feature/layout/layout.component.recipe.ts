import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import {
  LayoutParts,
  LayoutContentParts,
  LayoutFooterParts,
  LayoutHeaderParts,
  LayoutPanelParts
} from "./layout.parts.constant.ts"
import { SideSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const LayoutBaseRecipe = Recipe.make(LayoutParts)({
  base: {
    root: {
      background: Tokens.Colors({ value: "surface" }),
      color: Tokens.Colors({ value: "fg" }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      lineHeight: Style.LineHeight({ value: 1.6 })
    }
  }
})

export const LayoutHeaderBaseRecipe = Recipe.make(LayoutHeaderParts)({
  base: {
    root: {
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      borderWidth: Style.Length.Zero,
      top: Style.Length.Zero,
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 4 }),
      height: Tokens.Size({ value: "header" }),
      paddingInline: Tokens.Spacing({ value: 6 }),
      background: Tokens.Colors({ value: "surface" })
    }
  }
})

export const LayoutPanelBaseRecipe = Recipe.make(LayoutPanelParts)({
  base: {
    root: {
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      borderWidth: Style.Length.Zero,
      top: Tokens.Size({ value: "header" }),
      padding: Tokens.Spacing({ value: 6 })
    }
  },
  variants: {
    side: Variant.make(
      SideSchema,
      {
        start: { root: { width: Tokens.Size({ value: "sidebar" }) } },
        end: { root: { width: Tokens.Size({ value: "panel" }), background: Tokens.Colors({ value: "surface" }) } }
      },
      { default: "start" }
    )
  }
})

export const LayoutContentBaseRecipe = Recipe.make(LayoutContentParts)({
  base: {
    root: {
      minWidth: Style.Length.Zero,
      maxWidth: Tokens.Size({ value: "content" }),
      paddingInline: Tokens.Spacing({ value: 12 }),
      paddingBlock: Tokens.Spacing({ value: 8 })
    }
  }
})

export const LayoutFooterBaseRecipe = Recipe.make(LayoutFooterParts)({
  base: {
    root: {
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      borderWidth: Style.Length.Zero,
      paddingInline: Tokens.Spacing({ value: 6 }),
      paddingBlock: Tokens.Spacing({ value: 4 }),
      color: Tokens.Colors({ value: "fgMuted" })
    }
  }
})
