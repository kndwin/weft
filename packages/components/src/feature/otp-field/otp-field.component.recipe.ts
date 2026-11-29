import * as Recipe from "@weft/design-system/Recipe"
import { OtpFieldParts } from "./otp-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const OtpFieldRecipe = Recipe.make(OtpFieldParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing(2),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    slot: {
      width: Tokens.Size("control2"),
      height: Tokens.Size("control2"),
      padding: Style.Length.Zero,
      textAlign: Style.TextAlign.Center,
      fontFamily: Tokens.Font("mono"),
      fontSize: Tokens.Text(4),
      fontWeight: Tokens.Weight("semibold"),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { borderColor: Tokens.Colors("fgMuted") },
        filled: { borderColor: Tokens.Colors("fgMuted") },
        invalid: { borderColor: Tokens.Colors("danger") }
      }
    }
  }
})
