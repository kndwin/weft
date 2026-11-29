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
      color: Tokens.Colors({ value: "fg" })
    },
    box: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "check" }),
      height: Tokens.Size({ value: "check" }),
      padding: Style.Length.Zero,
      color: Tokens.Colors({ value: "accentFg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Colors({ value: "fgMuted" }) },
        checked: { background: Tokens.Colors({ value: "accent" }), borderColor: Tokens.Colors({ value: "accent" }) },
        indeterminate: {
          background: Tokens.Colors({ value: "accent" }),
          borderColor: Tokens.Colors({ value: "accent" })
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
