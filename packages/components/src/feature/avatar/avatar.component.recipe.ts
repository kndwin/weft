import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { AvatarParts } from "./avatar.parts.constant.ts"
import { AvatarSizeSchema, HueSchema, ShapeSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const AvatarBaseRecipe = Recipe.make(AvatarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      overflow: Style.Overflow.Hidden,
      background: Tokens.Colors({ value: "surfaceMuted" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      states: { loaded: { background: Tokens.Colors({ value: "surface" }) } }
    },
    image: { width: Style.Length.Fill, height: Style.Length.Fill },
    fallback: {
      fontFamily: Tokens.Font({ value: "body" }),
      fontWeight: Tokens.Weight({ value: "semibold" }),
      color: Tokens.Hues({ value: "onHue" }),
      lineHeight: Style.LineHeight({ value: 1 })
    }
  },
  variants: {
    size: Variant.make(
      AvatarSizeSchema,
      {
        1: {
          root: { width: Tokens.Size({ value: "avatar1" }), height: Tokens.Size({ value: "avatar1" }) },
          fallback: { fontSize: Tokens.Text({ value: 1 }) }
        },
        2: {
          root: { width: Tokens.Size({ value: "avatar2" }), height: Tokens.Size({ value: "avatar2" }) },
          fallback: { fontSize: Tokens.Text({ value: 2 }) }
        },
        3: {
          root: { width: Tokens.Size({ value: "avatar3" }), height: Tokens.Size({ value: "avatar3" }) },
          fallback: { fontSize: Tokens.Text({ value: 3 }) }
        }
      },
      { default: "2" }
    ),
    shape: Variant.make(ShapeSchema, { circle: {}, square: {} }, { default: "circle" }),
    hue: Variant.make(HueSchema, {
      blue: { root: { background: Tokens.Hues({ value: "blue" }) } },
      green: { root: { background: Tokens.Hues({ value: "green" }) } },
      amber: { root: { background: Tokens.Hues({ value: "amber" }) } },
      rose: { root: { background: Tokens.Hues({ value: "rose" }) } }
    })
  }
})
