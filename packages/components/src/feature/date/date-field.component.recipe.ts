import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { DateFieldParts } from "./date-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DateFieldRecipe = Recipe.make(DateFieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(2),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("field"),
      fontFamily: Tokens.Font("body"),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: { fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("medium"), color: Tokens.Colors("fg") },
    group: { display: Style.Display.Flex, gap: Tokens.Spacing(2) },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      height: Tokens.Size("control2"),
      paddingInline: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { hover: { borderColor: Tokens.Colors("fgMuted") }, invalid: { borderColor: Tokens.Colors("danger") } }
    },
    trigger: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size("control2"),
      height: Tokens.Size("control2"),
      padding: Style.Length.Zero,
      color: Tokens.Colors("fgMuted"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      states: {
        hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
        open: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible
    },
    popup: {
      padding: Tokens.Spacing(3),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    }
  }
})
