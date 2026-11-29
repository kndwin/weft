import * as Recipe from "@weft/design-system/Recipe"
import { SwitchParts } from "./switch.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SwitchBaseRecipe = Recipe.make(SwitchParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 })
    },
    track: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size.SwitchWidth,
      height: Tokens.Size.SwitchHeight,
      padding: Style.Length.Zero,
      background: Tokens.Gray({ value: 6 }),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion.Fast,
      states: {
        checked: { background: Tokens.Accent({ value: 9 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    thumb: {
      display: Style.Display.Block,
      width: Tokens.Size.SwitchThumb,
      height: Tokens.Size.SwitchThumb,
      background: Tokens.Gray({ value: 1 }),
      transitionDuration: Tokens.Motion.Fast,
      states: { checked: { background: Tokens.Accent.Contrast } }
    }
  }
})
