import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import { DateFieldParts } from "./date-field.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DateFieldBaseRecipe = Recipe.make(DateFieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size.Field,
      fontFamily: Tokens.Font.Body,
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Medium,
      color: Tokens.Gray({ value: 12 })
    },
    group: { display: Style.Display.Flex, gap: Tokens.Spacing({ value: 2 }) },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      height: Tokens.Size.Control2,
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        hover: { borderColor: Tokens.Gray({ value: 11 }) },
        invalid: { borderColor: Tokens.Danger({ value: 9 }) }
      }
    },
    trigger: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size.Control2,
      height: Tokens.Size.Control2,
      padding: Style.Length.Zero,
      color: Tokens.Gray({ value: 11 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      states: {
        hover: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
        open: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      padding: Tokens.Spacing({ value: 3 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    }
  }
})
