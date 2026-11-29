import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { InputParts } from "./input.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const InputRecipe = Recipe.make(InputParts)({
  base: {
    root: {
      width: Style.Length.Fill,
      minWidth: Style.Length.Zero,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      paddingInline: Tokens.Spacing(3),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { borderColor: Tokens.Colors("fgMuted") },
        invalid: { borderColor: Tokens.Colors("danger") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      { 1: { root: { height: Tokens.Size("control1") } }, 2: { root: { height: Tokens.Size("control2") } } },
      { default: "2" }
    )
  }
})
