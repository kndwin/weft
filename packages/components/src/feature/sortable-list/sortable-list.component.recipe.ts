import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { SortableListParts } from "./sortable-list.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SortableListBaseRecipe = Recipe.make(SortableListParts)({
  base: {
    list: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 1 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "column" }),
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { moving: { opacity: Style.Opacity({ value: 0.6 }), borderColor: Tokens.Colors({ value: "ring" }) } }
    },
    label: { flexGrow: Style.FlexFactor({ value: 1 }), minWidth: Style.Length.Zero },
    handle: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size({ value: "control1" }),
      height: Tokens.Size({ value: "control1" }),
      padding: Style.Length.Zero,
      color: Tokens.Colors({ value: "fgMuted" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: { hover: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) } }
    },
    status: { position: Style.Position.Absolute, overflow: Style.Overflow.Hidden, whiteSpace: Style.WhiteSpace.NoWrap }
  },
  variants: {
    stacked: Variant.makeFlag({
      item: {
        flexWrap: Style.FlexWrap.Wrap,
        justifyContent: Style.Justify.Between,
        rowGap: Tokens.Spacing({ value: 2 })
      },
      label: { flexBasis: Style.Length.Fill }
    })
  }
})
