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
      background: Tokens.Gray({ value: 3 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      states: { loaded: { background: Tokens.Gray({ value: 1 }) } }
    },
    image: { width: Style.Length.Fill, height: Style.Length.Fill },
    fallback: {
      fontFamily: Tokens.Font.Body,
      fontWeight: Tokens.Weight.Semibold,
      lineHeight: Style.LineHeight({ value: 1 })
    }
  },
  variants: {
    size: Variant.make(
      AvatarSizeSchema,
      {
        1: {
          root: { width: Tokens.Size.Avatar1, height: Tokens.Size.Avatar1 },
          fallback: { fontSize: Tokens.Text({ value: 1 }) }
        },
        2: {
          root: { width: Tokens.Size.Avatar2, height: Tokens.Size.Avatar2 },
          fallback: { fontSize: Tokens.Text({ value: 2 }) }
        },
        3: {
          root: { width: Tokens.Size.Avatar3, height: Tokens.Size.Avatar3 },
          fallback: { fontSize: Tokens.Text({ value: 3 }) }
        }
      },
      { default: "2" }
    ),
    shape: Variant.make(ShapeSchema, { circle: {}, square: {} }, { default: "circle" }),
    hue: Variant.make(HueSchema, {
      blue: { root: { background: Tokens.Blue({ value: 9 }), color: Tokens.Blue.Contrast } },
      green: { root: { background: Tokens.Green({ value: 9 }), color: Tokens.Green.Contrast } },
      amber: { root: { background: Tokens.Amber({ value: 9 }), color: Tokens.Amber.Contrast } },
      rose: { root: { background: Tokens.Rose({ value: 9 }), color: Tokens.Rose.Contrast } }
    })
  }
})
