import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { OrientationSchema } from "../../platform/scale/scales.schema.ts"
import { SeparatorParts } from "./separator.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SeparatorBaseRecipe = Recipe.make(SeparatorParts)({
  base: { root: { flexShrink: Style.FlexFactor({ value: 0 }), background: Tokens.Colors({ value: "border" }) } },
  variants: {
    orientation: Variant.make(
      OrientationSchema,
      {
        horizontal: { root: { width: Style.Length.Fill, height: Tokens.Stroke({ value: "border" }) } },
        vertical: {
          root: {
            alignSelf: Style.Align.Stretch,
            width: Tokens.Stroke({ value: "border" }),
            minHeight: Style.Length.Fill
          }
        }
      },
      { default: "horizontal" }
    )
  }
})
