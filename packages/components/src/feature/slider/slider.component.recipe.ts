import * as Recipe from "@weft/design-system/Recipe"
import { SliderParts } from "./slider.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SliderBaseRecipe = Recipe.make(SliderParts)({
  base: {
    root: {
      width: Tokens.Size({ value: "field" }),
      maxWidth: Style.Length.Fill,
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    control: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size({ value: "sliderThumb" })
    },
    track: {
      position: Style.Position.Relative,
      flexGrow: Style.FlexFactor({ value: 1 }),
      height: Tokens.Size({ value: "sliderTrack" }),
      background: Tokens.Colors({ value: "border" })
    },
    indicator: {
      position: Style.Position.Absolute,
      top: Style.Length.Zero,
      bottom: Style.Length.Zero,
      background: Tokens.Colors({ value: "accent" })
    },
    thumb: {
      position: Style.Position.Absolute,
      width: Tokens.Size({ value: "sliderThumb" }),
      height: Tokens.Size({ value: "sliderThumb" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "focus" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "accent" })
    }
  }
})
