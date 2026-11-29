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
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Colors({ value: "fgMuted" }) },
        filled: { borderColor: Tokens.Colors({ value: "fgMuted" }) },
        invalid: { borderColor: Tokens.Colors({ value: "danger" }) }
      }
    }
  }
})
