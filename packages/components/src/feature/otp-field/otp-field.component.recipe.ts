import * as Recipe from "@weft/design-system/Recipe"
import { OtpFieldParts } from "./otp-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const OtpFieldBaseRecipe = Recipe.make(OtpFieldParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing({ value: 2 }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    slot: {
      width: Tokens.Size({ value: "control2" }),
      height: Tokens.Size({ value: "control2" }),
      padding: Style.Length.Zero,
      textAlign: Style.TextAlign.Center,
      fontFamily: Tokens.Font({ value: "mono" }),
      fontSize: Tokens.Text({ value: 4 }),
      fontWeight: Tokens.Weight({ value: "semibold" }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Gray({ value: 11 }) },
        filled: { borderColor: Tokens.Gray({ value: 11 }) },
        invalid: { borderColor: Tokens.Danger({ value: 9 }) }
      }
    }
  }
})
