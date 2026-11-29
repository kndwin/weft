import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { SectionParts } from "./layout.parts.constant.ts"
import { SpaceSchema, SurfaceSchema } from "../../platform/scale/scales.schema.ts"
import { composeSpaceVariants } from "./space.pure.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SectionBaseRecipe = Recipe.make(SectionParts)({
  base: {
    root: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, minWidth: Style.Length.Zero }
  },
  variants: {
    gap: Variant.make(SpaceSchema, composeSpaceVariants({ property: "gap" }), { default: "0" }),
    pad: Variant.make(SpaceSchema, composeSpaceVariants({ property: "padding" }), { default: "0" }),
    surface: Variant.make(
      SurfaceSchema,
      {
        none: {},
        base: { root: { background: Tokens.Colors({ value: "surface" }), color: Tokens.Colors({ value: "fg" }) } },
        muted: {
          root: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) }
        },
        card: {
          root: {
            background: Tokens.Colors({ value: "surface" }),
            color: Tokens.Colors({ value: "fg" }),
            borderWidth: Tokens.Stroke({ value: "border" }),
            borderStyle: Style.BorderStyle.Solid,
            borderColor: Tokens.Colors({ value: "border" }),
            overflow: Style.Overflow.Hidden
          }
        }
      },
      { default: "none" }
    ),
    divided: Variant.makeFlag({})
  }
})
