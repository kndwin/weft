import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { AvatarParts } from "./avatar.parts.constant.ts"
import { AvatarSizeSchema, HueSchema, ShapeSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const AvatarRecipe = Recipe.make(AvatarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      overflow: Style.Overflow.Hidden,
      background: Tokens.Colors("surfaceMuted"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      states: { loaded: { background: Tokens.Colors("surface") } }
    },
    image: { width: Style.Length.Fill, height: Style.Length.Fill },
    fallback: {
      fontFamily: Tokens.Font("body"),
      fontWeight: Tokens.Weight("semibold"),
      color: Tokens.Hues("onHue"),
      lineHeight: Style.LineHeight({ value: 1 })
    }
  },
  variants: {
    size: Variant.make(
      AvatarSizeSchema,
      {
        1: {
          root: { width: Tokens.Size("avatar1"), height: Tokens.Size("avatar1") },
          fallback: { fontSize: Tokens.Text(1) }
        },
        2: {
          root: { width: Tokens.Size("avatar2"), height: Tokens.Size("avatar2") },
          fallback: { fontSize: Tokens.Text(2) }
        },
        3: {
          root: { width: Tokens.Size("avatar3"), height: Tokens.Size("avatar3") },
          fallback: { fontSize: Tokens.Text(3) }
        }
      },
      { default: "2" }
    ),
    shape: Variant.make(ShapeSchema, { circle: {}, square: {} }, { default: "circle" }),
    hue: Variant.make(HueSchema, {
      blue: { root: { background: Tokens.Hues("blue") } },
      green: { root: { background: Tokens.Hues("green") } },
      amber: { root: { background: Tokens.Hues("amber") } },
      rose: { root: { background: Tokens.Hues("rose") } }
    })
  }
})
