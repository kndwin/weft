import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { OrientationSchema } from "../../platform/scale/scales.schema.ts"
import { RadioGroupParts } from "./radio-group.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const RadioGroupRecipe = Recipe.make(RadioGroupParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      gap: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg")
    },
    item: { display: Style.Display.InlineFlex, alignItems: Style.Align.Center, gap: Tokens.Spacing(2) },
    radio: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size("check"),
      height: Tokens.Size("check"),
      padding: Style.Length.Zero,
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { borderColor: Tokens.Colors("fgMuted") },
        checked: { borderColor: Tokens.Colors("accent") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: { background: Tokens.Colors("accent") }
  },
  variants: {
    orientation: Variant.make(
      OrientationSchema,
      {
        horizontal: { root: { flexDirection: Style.FlexDirection.Row, flexWrap: Style.FlexWrap.Wrap } },
        vertical: { root: { flexDirection: Style.FlexDirection.Column } }
      },
      { default: "vertical" }
    )
  }
})
