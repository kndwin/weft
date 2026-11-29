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

export const LayoutRecipe = Recipe.make(LayoutParts)({
  base: {
    root: {
      background: Tokens.Colors("surface"),
      color: Tokens.Colors("fg"),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      lineHeight: Style.LineHeight({ value: 1.6 })
    }
  }
})

export const LayoutHeaderRecipe = Recipe.make(LayoutHeaderParts)({
  base: {
    root: {
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      borderWidth: Style.Length.Zero,
      top: Style.Length.Zero,
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(4),
      height: Tokens.Size("header"),
      paddingInline: Tokens.Spacing(6),
      background: Tokens.Colors("surface")
    }
  }
})

export const LayoutPanelRecipe = Recipe.make(LayoutPanelParts)({
  base: {
    root: {
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      borderWidth: Style.Length.Zero,
      top: Tokens.Size("header"),
      padding: Tokens.Spacing(6)
    }
  },
  variants: {
    side: Variant.make(
      SideSchema,
      {
        start: { root: { width: Tokens.Size("sidebar") } },
        end: { root: { width: Tokens.Size("panel"), background: Tokens.Colors("surface") } }
      },
      { default: "start" }
    )
  }
})

export const LayoutContentRecipe = Recipe.make(LayoutContentParts)({
  base: {
    root: {
      minWidth: Style.Length.Zero,
      maxWidth: Tokens.Size("content"),
      paddingInline: Tokens.Spacing(12),
      paddingBlock: Tokens.Spacing(8)
    }
  }
})

export const LayoutFooterRecipe = Recipe.make(LayoutFooterParts)({
  base: {
    root: {
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      borderWidth: Style.Length.Zero,
      paddingInline: Tokens.Spacing(6),
      paddingBlock: Tokens.Spacing(4),
      color: Tokens.Colors("fgMuted")
    }
  }
})
