import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { SwatchParts } from "./swatch.parts.constant.ts"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SwatchRecipe = Recipe.make(SwatchParts)({
  base: {
    root: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border")
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { root: { width: Tokens.Spacing(3), height: Tokens.Spacing(3) } },
        2: { root: { width: Tokens.Spacing(4), height: Tokens.Spacing(4) } }
      },
      { default: "2" }
    ),
    round: Variant.makeFlag({})
  }
})
