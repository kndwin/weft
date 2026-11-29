import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { PopoverParts } from "./popover.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const PopoverRecipe = Recipe.make(PopoverParts)({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible
    },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(2),
      width: Tokens.Size("column"),
      maxWidth: Style.Length.Fill,
      padding: Tokens.Spacing(4),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    title: { margin: Style.Length.Zero, fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("semibold") },
    description: {
      margin: Style.Length.Zero,
      color: Tokens.Colors("fgMuted"),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    body: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, gap: Tokens.Spacing(2) }
  },
  variants: { wide: Variant.makeFlag({ popup: { width: Tokens.Size("panel") } }) }
})
