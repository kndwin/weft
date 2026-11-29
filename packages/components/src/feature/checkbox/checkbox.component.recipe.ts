import * as Recipe from "@weft/design-system/Recipe"
import { CheckboxParts } from "./checkbox.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CheckboxRecipe = Recipe.make(CheckboxParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing(2),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg")
    },
    box: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size("check"),
      height: Tokens.Size("check"),
      padding: Style.Length.Zero,
      color: Tokens.Colors("accentFg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { borderColor: Tokens.Colors("fgMuted") },
        checked: { background: Tokens.Colors("accent"), borderColor: Tokens.Colors("accent") },
        indeterminate: { background: Tokens.Colors("accent"), borderColor: Tokens.Colors("accent") },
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
