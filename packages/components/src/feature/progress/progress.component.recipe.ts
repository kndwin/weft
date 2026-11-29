import * as Recipe from "@weft/design-system/Recipe"
import { ProgressParts } from "./progress.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ProgressRecipe = Recipe.make(ProgressParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(2),
      width: Tokens.Size("field"),
      maxWidth: Style.Length.Fill,
      fontFamily: Tokens.Font("body")
    },
    header: {
      display: Style.Display.Flex,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2),
      fontSize: Tokens.Text(2)
    },
    label: { fontWeight: Tokens.Weight("medium"), color: Tokens.Colors("fg") },
    value: { color: Tokens.Colors("fgMuted") },
    track: {
      position: Style.Position.Relative,
      height: Tokens.Size("sliderTrack"),
      overflow: Style.Overflow.Hidden,
      background: Tokens.Colors("surfaceMuted")
    },
    indicator: {
      position: Style.Position.Absolute,
      top: Style.Length.Zero,
      background: Tokens.Colors("accent"),
      transitionDuration: Tokens.Motion("fast"),
      states: { indeterminate: { width: Style.Length.Fill, opacity: Style.Opacity({ value: 0.35 }) } }
    }
  }
})
