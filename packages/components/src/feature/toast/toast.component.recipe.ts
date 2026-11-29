import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { ToastParts } from "./toast.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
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
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      overflow: Style.Overflow.Visible,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.ColumnReverse,
      gap: Tokens.Spacing({ value: 2 }),
      width: Tokens.Size({ value: "column" }),
      maxWidth: Style.Length.Fill
    },
    root: {
      position: Style.Position.Relative,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 1 }),
      paddingBlock: Tokens.Spacing({ value: 3 }),
      paddingInline: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        starting: { opacity: Style.Opacity({ value: 0 }) },
        ending: { opacity: Style.Opacity({ value: 0 }) },
        limited: { display: Style.Display.None }
      }
    },
    title: { fontWeight: Tokens.Weight({ value: "semibold" }) },
    description: { color: Tokens.Colors({ value: "fgMuted" }), lineHeight: Style.LineHeight({ value: 1.4 }) },
    close: { position: Style.Position.Absolute, top: Tokens.Spacing({ value: 2 }), right: Tokens.Spacing({ value: 2 }) }
  }
})
