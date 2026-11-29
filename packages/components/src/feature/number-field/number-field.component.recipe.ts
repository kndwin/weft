import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { NumberFieldParts } from "./number-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const NumberFieldRecipe = Recipe.make(NumberFieldParts)({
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
    group: {
      display: Style.Display.Flex,
      height: Tokens.Size("control2"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      overflow: Style.Overflow.Hidden,
      transitionDuration: Tokens.Motion("fast"),
      states: { focused: { borderColor: Tokens.Colors("ring") }, invalid: { borderColor: Tokens.Colors("danger") } }
    },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      textAlign: Style.TextAlign.Center,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero
    },
    step: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size("control2"),
      fontSize: Tokens.Text(3),
      color: Tokens.Colors("fgMuted"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    }
  }
})
