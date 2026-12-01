import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import { ToastParts } from "./toast.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToastBaseRecipe = Recipe.make(ToastParts)({
  base: {
    viewport: {
      inset: Style.Length.Auto,
      right: Tokens.Spacing({ value: 4 }),
      bottom: Tokens.Spacing({ value: 4 }),
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      overflow: Style.Overflow.Visible,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.ColumnReverse,
      gap: Tokens.Spacing({ value: 2 }),
      width: Tokens.Size.Column,
      maxWidth: Style.Length.Fill
    },
    root: {
      position: Style.Position.Relative,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 1 }),
      paddingBlock: Tokens.Spacing({ value: 3 }),
      paddingInline: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        starting: { opacity: Style.Opacity({ value: 0 }) },
        ending: { opacity: Style.Opacity({ value: 0 }) },
        limited: { display: Style.Display.None }
      }
    },
    title: { fontWeight: Tokens.Weight.Semibold },
    description: { color: Tokens.Gray({ value: 11 }), lineHeight: Style.LineHeight({ value: 1.4 }) },
    close: { position: Style.Position.Absolute, top: Tokens.Spacing({ value: 2 }), right: Tokens.Spacing({ value: 2 }) }
  }
})
