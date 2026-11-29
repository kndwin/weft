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
      color: Tokens.Gray({ value: 12 }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { moving: { opacity: Style.Opacity({ value: 0.6 }), borderColor: Tokens.Accent({ value: 8 }) } }
    },
    label: { flexGrow: Style.FlexFactor({ value: 1 }), minWidth: Style.Length.Zero },
    handle: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size({ value: "control1" }),
      height: Tokens.Size({ value: "control1" }),
      padding: Style.Length.Zero,
      color: Tokens.Gray({ value: 11 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: { hover: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) } }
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
