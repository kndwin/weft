import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { SectionParts } from "./layout.parts.constant.ts"
import { SpaceSchema, SurfaceSchema } from "../../platform/scale/scales.schema.ts"
import { composeSpaceVariants } from "./space.pure.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SectionRecipe = Recipe.make(SectionParts)({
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
        base: { root: { background: Tokens.Colors("surface"), color: Tokens.Colors("fg") } },
        muted: { root: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") } },
        card: {
          root: {
            background: Tokens.Colors("surface"),
            color: Tokens.Colors("fg"),
            borderWidth: Tokens.Stroke("border"),
            borderStyle: Style.BorderStyle.Solid,
            borderColor: Tokens.Colors("border"),
            overflow: Style.Overflow.Hidden
          }
        }
      },
      { default: "none" }
    ),
    divided: Variant.makeFlag({})
  }
})
