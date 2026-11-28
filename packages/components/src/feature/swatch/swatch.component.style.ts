import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { SwatchParts } from "./swatch.parts.constant.ts"
import { Colors, Radius, Spacing, Stroke } from "../../platform/token/contract.token.ts"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"

export const SwatchStyle = Recipe.make(SwatchParts)({
  base: {
    root: {
      display: "inline-block",
      flexShrink: 0,
      verticalAlign: "middle",
      borderRadius: Radius.avatarSquare,
      borderWidth: Stroke.border,
      borderStyle: "solid",
      borderColor: Colors.border
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { root: { width: Spacing[3], height: Spacing[3] } },
        2: { root: { width: Spacing[4], height: Spacing[4] } }
      },
      { default: "2" }
    ),
    round: Variant.makeFlag({ root: { borderRadius: Radius.full } })
  }
})
