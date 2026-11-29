import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { ToastParts } from "./toast.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToastRecipe = Recipe.make(ToastParts)({
  base: {
    viewport: {
      inset: Style.Length.Auto,
      right: Tokens.Spacing(4),
      bottom: Tokens.Spacing(4),
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.ColumnReverse,
      gap: Tokens.Spacing(2),
      width: Tokens.Size("column"),
      maxWidth: Style.Length.Fill
    },
    root: {
      position: Style.Position.Relative,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(1),
      paddingBlock: Tokens.Spacing(3),
      paddingInline: Tokens.Spacing(4),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        starting: { opacity: Style.Opacity({ value: 0 }) },
        ending: { opacity: Style.Opacity({ value: 0 }) },
        limited: { display: Style.Display.None }
      }
    },
    title: { fontWeight: Tokens.Weight("semibold") },
    description: { color: Tokens.Colors("fgMuted"), lineHeight: Style.LineHeight({ value: 1.4 }) },
    close: { position: Style.Position.Absolute, top: Tokens.Spacing(2), right: Tokens.Spacing(2) }
  }
})
