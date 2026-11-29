import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { SortableListParts } from "./sortable-list.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SortableListRecipe = Recipe.make(SortableListParts)({
  base: {
    list: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(1),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("column"),
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing(2),
      paddingBlock: Tokens.Spacing(2),
      paddingInline: Tokens.Spacing(2),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { moving: { opacity: Style.Opacity({ value: 0.6 }), borderColor: Tokens.Colors("ring") } }
    },
    label: { flexGrow: Style.FlexFactor({ value: 1 }), minWidth: Style.Length.Zero },
    handle: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size("control1"),
      height: Tokens.Size("control1"),
      padding: Style.Length.Zero,
      color: Tokens.Colors("fgMuted"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      states: { hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") } }
    },
    status: { position: Style.Position.Absolute, overflow: Style.Overflow.Hidden, whiteSpace: Style.WhiteSpace.NoWrap }
  },
  variants: {
    stacked: Variant.makeFlag({
      item: { flexWrap: Style.FlexWrap.Wrap, justifyContent: Style.Justify.Between, rowGap: Tokens.Spacing(2) },
      label: { flexBasis: Style.Length.Fill }
    })
  }
})
