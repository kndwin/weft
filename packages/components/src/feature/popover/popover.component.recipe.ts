import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { PopoverParts } from "./popover.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const PopoverBaseRecipe = Recipe.make(PopoverParts)({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Tokens.Size({ value: "column" }),
      maxWidth: Style.Length.Fill,
      padding: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    title: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "semibold" })
    },
    description: {
      margin: Style.Length.Zero,
      color: Tokens.Colors({ value: "fgMuted" }),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    body: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, gap: Tokens.Spacing({ value: 2 }) }
  },
  variants: { wide: Variant.makeFlag({ popup: { width: Tokens.Size({ value: "panel" }) } }) }
})
