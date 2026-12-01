import * as Recipe from "@weft/design-system/recipe"
import * as Variant from "@weft/design-system/variant"
import { SwatchParts } from "./swatch.parts.constant.ts"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SwatchBaseRecipe = Recipe.make(SwatchParts)({
  base: {
    root: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { root: { width: Tokens.Spacing({ value: 3 }), height: Tokens.Spacing({ value: 3 }) } },
        2: { root: { width: Tokens.Spacing({ value: 4 }), height: Tokens.Spacing({ value: 4 }) } }
      },
      { default: "2" }
    ),
    round: Variant.makeFlag({})
  }
})
