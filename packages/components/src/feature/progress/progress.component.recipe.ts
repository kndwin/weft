import * as Recipe from "@weft/design-system/Recipe"
import { ProgressParts } from "./progress.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ProgressBaseRecipe = Recipe.make(ProgressParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Tokens.Size({ value: "field" }),
      maxWidth: Style.Length.Fill,
      fontFamily: Tokens.Font({ value: "body" })
    },
    header: {
      display: Style.Display.Flex,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 }),
      fontSize: Tokens.Text({ value: 2 })
    },
    label: { fontWeight: Tokens.Weight({ value: "medium" }), color: Tokens.Colors({ value: "fg" }) },
    value: { color: Tokens.Colors({ value: "fgMuted" }) },
    track: {
      position: Style.Position.Relative,
      height: Tokens.Size({ value: "sliderTrack" }),
      overflow: Style.Overflow.Hidden,
      background: Tokens.Colors({ value: "surfaceMuted" })
    },
    indicator: {
      position: Style.Position.Absolute,
      top: Style.Length.Zero,
      background: Tokens.Colors({ value: "accent" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { indeterminate: { width: Style.Length.Fill, opacity: Style.Opacity({ value: 0.35 }) } }
    }
  }
})
