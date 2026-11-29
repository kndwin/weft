import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import {
  LayoutBaseRecipe,
  LayoutContentBaseRecipe,
  LayoutFooterBaseRecipe,
  LayoutHeaderBaseRecipe,
  LayoutPanelBaseRecipe
} from "./layout.component.recipe.ts"

export const LayoutNativeRecipe = Recipe.makeOverride(
  LayoutBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Stroke.Border,
      overflow: Style.Overflow.Hidden,
      background: Tokens.Gray({ value: 6 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    }
  }
})

export const LayoutHeaderNativeRecipe = Recipe.makeOverride(
  LayoutHeaderBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      flexDirection: Style.FlexDirection.Row,
      paddingInline: Tokens.Spacing({ value: 4 }),
      color: Tokens.Gray({ value: 12 }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Semibold
    }
  }
})

export const LayoutPanelNativeRecipe = Recipe.makeOverride(
  LayoutPanelBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      top: Style.Length.Zero,
      width: Style.Length.Fill,
      padding: Tokens.Spacing({ value: 4 }),
      color: Tokens.Gray({ value: 11 }),
      fontSize: Tokens.Text({ value: 2 })
    }
  },
  variants: {
    side: {
      start: { root: { width: Style.Length.Fill, background: Tokens.Gray({ value: 2 }) } },
      end: { root: { width: Style.Length.Fill } }
    }
  }
})

export const LayoutContentNativeRecipe = Recipe.makeOverride(
  LayoutContentBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      paddingInline: Tokens.Spacing({ value: 4 }),
      paddingBlock: Tokens.Spacing({ value: 6 }),
      background: Tokens.Gray({ value: 1 })
    }
  }
})

export const LayoutFooterNativeRecipe = Recipe.makeOverride(
  LayoutFooterBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      paddingInline: Tokens.Spacing({ value: 4 }),
      background: Tokens.Gray({ value: 2 }),
      fontSize: Tokens.Text({ value: 1 })
    }
  }
})
