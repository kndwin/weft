import * as Recipe from "@weft/design-system/Recipe"
import { CheckboxParts } from "./checkbox.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CheckboxBaseRecipe = Recipe.make(CheckboxParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 })
    },
    box: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "check" }),
      height: Tokens.Size({ value: "check" }),
      padding: Style.Length.Zero,
      color: Tokens.Accent({ value: "contrast" }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Gray({ value: 11 }) },
        checked: { background: Tokens.Accent({ value: 9 }), borderColor: Tokens.Accent({ value: 9 }) },
        indeterminate: {
          background: Tokens.Accent({ value: 9 }),
          borderColor: Tokens.Accent({ value: 9 })
        },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: {
      display: Style.Display.None,
      width: Style.Length.Fill,
      height: Style.Length.Fill,
      states: { checked: { display: Style.Display.Block }, indeterminate: { display: Style.Display.Block } }
    }
  }
})
