import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import * as Variant from "@weft/design-system/variant"
import { PopoverParts } from "./popover.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const PopoverBaseRecipe = Recipe.make(PopoverParts)({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Tokens.Size.Column,
      maxWidth: Style.Length.Fill,
      padding: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    title: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Semibold
    },
    description: {
      margin: Style.Length.Zero,
      color: Tokens.Gray({ value: 11 }),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    body: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, gap: Tokens.Spacing({ value: 2 }) }
  },
  variants: {
    wide: Variant.makeFlag({ popup: { width: Tokens.Size.Panel } }),
    flush: Variant.makeFlag({ popup: { padding: Style.Length.Zero, overflow: Style.Overflow.Hidden } })
  }
})
