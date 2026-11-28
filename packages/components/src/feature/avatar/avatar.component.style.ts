import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { AvatarParts } from "./avatar.parts.constant.ts"
import { AvatarSizeSchema, HueSchema, ShapeSchema } from "../../platform/scale/scales.schema.ts"
import { Colors, Font, Hues, Radius, Size, Stroke, Text, Weight } from "../../platform/token/contract.token.ts"

export const AvatarStyle = Recipe.make(AvatarParts)({
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      overflow: "hidden",
      verticalAlign: "middle",
      userSelect: "none",
      background: Colors.surfaceMuted,
      borderWidth: Stroke.border,
      borderStyle: "solid",
      borderColor: Colors.border,

      states: { loaded: { background: Colors.surface } }
    },
    image: { width: "100%", height: "100%", objectFit: "cover" },
    fallback: { fontFamily: Font.body, fontWeight: Weight.semibold, color: Hues.onHue, lineHeight: 1 }
  },
  variants: {
    size: Variant.make(
      AvatarSizeSchema,
      {
        1: { root: { width: Size.avatar1, height: Size.avatar1 }, fallback: { fontSize: Text[1] } },
        2: { root: { width: Size.avatar2, height: Size.avatar2 }, fallback: { fontSize: Text[2] } },
        3: { root: { width: Size.avatar3, height: Size.avatar3 }, fallback: { fontSize: Text[3] } }
      },
      { default: "2" }
    ),
    shape: Variant.make(
      ShapeSchema,
      {
        circle: { root: { borderRadius: Radius.full } },
        square: { root: { borderRadius: Radius.avatarSquare } }
      },
      { default: "circle" }
    ),

    hue: Variant.make(HueSchema, {
      blue: { root: { background: Hues.blue } },
      green: { root: { background: Hues.green } },
      amber: { root: { background: Hues.amber } },
      rose: { root: { background: Hues.rose } }
    })
  }
})
