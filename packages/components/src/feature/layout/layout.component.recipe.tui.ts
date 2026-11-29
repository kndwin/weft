import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import {
  LayoutBaseRecipe,
  LayoutContentBaseRecipe,
  LayoutFooterBaseRecipe,
  LayoutHeaderBaseRecipe,
  LayoutPanelBaseRecipe
} from "./layout.component.recipe.ts"

export const LayoutTuiRecipe = Recipe.makeOverride(
  LayoutBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      width: Style.Length.Fill,
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      border: Tui.Border.Rounded
    }
  }
})

export const LayoutHeaderTuiRecipe = Recipe.makeOverride(
  LayoutHeaderBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      flexDirection: Style.FlexDirection.Row,
      background: Tokens.Gray({ value: 3 }),
      color: Tokens.Gray({ value: 12 }),
      fontWeight: Tokens.Weight.Semibold
    }
  }
})

export const LayoutPanelTuiRecipe = Recipe.makeOverride(
  LayoutPanelBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      top: Style.Length.Zero,
      color: Tokens.Gray({ value: 11 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      flexShrink: Style.FlexFactor({ value: 0 })
    }
  },
  variants: { side: { start: { root: { background: Tokens.Gray({ value: 2 }) } } } }
})

export const LayoutContentTuiRecipe = Recipe.makeOverride(
  LayoutContentBaseRecipe,
  Tui.Target
)({ base: { root: { flexGrow: Style.FlexFactor({ value: 1 }), paddingBlock: Tokens.Spacing({ value: 4 }) } } })

export const LayoutFooterTuiRecipe = Recipe.makeOverride(
  LayoutFooterBaseRecipe,
  Tui.Target
)({ base: { root: { paddingBlock: Tokens.Spacing({ value: 2 }), background: Tokens.Gray({ value: 3 }) } } })
