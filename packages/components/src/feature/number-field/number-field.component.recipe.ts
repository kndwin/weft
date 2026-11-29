import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { NumberFieldParts } from "./number-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const NumberFieldBaseRecipe = Recipe.make(NumberFieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "field" }),
      fontFamily: Tokens.Font({ value: "body" }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Gray({ value: 12 })
    },
    group: {
      display: Style.Display.Flex,
      height: Tokens.Size({ value: "control2" }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      overflow: Style.Overflow.Hidden,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        focused: { borderColor: Tokens.Accent({ value: 8 }) },
        invalid: { borderColor: Tokens.Danger({ value: 9 }) }
      }
    },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      textAlign: Style.TextAlign.Center,
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Style.Length.Zero
    },
    step: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size({ value: "control2" }),
      fontSize: Tokens.Text({ value: 3 }),
      color: Tokens.Gray({ value: 11 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    }
  }
})
