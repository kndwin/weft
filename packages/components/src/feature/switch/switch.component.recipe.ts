import * as Recipe from "@weft/design-system/Recipe"
import { SwitchParts } from "./switch.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SwitchRecipe = Recipe.make(SwitchParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing(2),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg")
    },
    track: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size("switchWidth"),
      height: Tokens.Size("switchHeight"),
      padding: Style.Length.Zero,
      background: Tokens.Colors("border"),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion("fast"),
      states: { checked: { background: Tokens.Colors("accent") }, disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    thumb: {
      display: Style.Display.Block,
      width: Tokens.Size("switchThumb"),
      height: Tokens.Size("switchThumb"),
      background: Tokens.Colors("surface"),
      transitionDuration: Tokens.Motion("fast"),
      states: { checked: { background: Tokens.Colors("accentFg") } }
    }
  }
})
