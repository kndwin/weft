import * as Recipe from "@weft/design-system/Recipe"
import { SliderParts } from "./slider.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SliderRecipe = Recipe.make(SliderParts)({
  base: {
    root: {
      width: Tokens.Size("field"),
      maxWidth: Style.Length.Fill,
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    control: { display: Style.Display.Flex, alignItems: Style.Align.Center, height: Tokens.Size("sliderThumb") },
    track: {
      position: Style.Position.Relative,
      flexGrow: Style.FlexFactor({ value: 1 }),
      height: Tokens.Size("sliderTrack"),
      background: Tokens.Colors("border")
    },
    indicator: {
      position: Style.Position.Absolute,
      top: Style.Length.Zero,
      bottom: Style.Length.Zero,
      background: Tokens.Colors("accent")
    },
    thumb: {
      position: Style.Position.Absolute,
      width: Tokens.Size("sliderThumb"),
      height: Tokens.Size("sliderThumb"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("focus"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("accent")
    }
  }
})
