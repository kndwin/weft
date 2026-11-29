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
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" })
    },
    track: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "switchWidth" }),
      height: Tokens.Size({ value: "switchHeight" }),
      padding: Style.Length.Zero,
      background: Tokens.Colors({ value: "border" }),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        checked: { background: Tokens.Colors({ value: "accent" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    thumb: {
      display: Style.Display.Block,
      width: Tokens.Size({ value: "switchThumb" }),
      height: Tokens.Size({ value: "switchThumb" }),
      background: Tokens.Colors({ value: "surface" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { checked: { background: Tokens.Colors({ value: "accentFg" }) } }
    }
  }
})
