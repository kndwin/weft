import * as Recipe from "@weft/design-system/recipe"
import { SliderParts } from "./slider.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SliderBaseRecipe = Recipe.make(SliderParts)({
  base: {
    root: {
      width: Tokens.Size.Field,
      maxWidth: Style.Length.Fill,
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    control: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size.SliderThumb
    },
    track: {
      position: Style.Position.Relative,
      flexGrow: Style.FlexFactor({ value: 1 }),
      height: Tokens.Size.SliderTrack,
      background: Tokens.Gray({ value: 6 })
    },
    indicator: {
      position: Style.Position.Absolute,
      top: Style.Length.Zero,
      bottom: Style.Length.Zero,
      background: Tokens.Accent({ value: 9 })
    },
    thumb: {
      position: Style.Position.Absolute,
      width: Tokens.Size.SliderThumb,
      height: Tokens.Size.SliderThumb,
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Focus,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Accent({ value: 9 })
    }
  }
})
