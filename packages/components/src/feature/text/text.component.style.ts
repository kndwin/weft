import * as Style from "@weft/design-system/Style"
import * as Variant from "@weft/design-system/Variant"
import { TextParts } from "./text.parts.constant.ts"
import { Colors, Font, Text, Weight } from "../../platform/token/contract.token.ts"
import { TextSizeSchema, TextToneSchema, TextWeightSchema } from "../../platform/scale/scales.schema.ts"

export const TextStyle = Style.make(TextParts)({
  base: { root: { margin: 0, minWidth: 0 } },
  variants: {
    size: Variant.make(TextSizeSchema, {
      1: { root: { fontSize: Text[1], lineHeight: 1.5 } },
      2: { root: { fontSize: Text[2], lineHeight: 1.55 } },
      3: { root: { fontSize: Text[3], lineHeight: 1.6 } },
      4: { root: { fontSize: Text[4], lineHeight: 1.55 } },
      5: { root: { fontSize: Text[5], lineHeight: 1.35 } },
      6: { root: { fontSize: Text[6], lineHeight: 1.2 } }
    }),
    tone: Variant.make(TextToneSchema, {
      default: { root: { color: Colors.fg } },
      muted: { root: { color: Colors.fgMuted } },
      accent: { root: { color: Colors.accent } },
      danger: { root: { color: Colors.danger } }
    }),
    weight: Variant.make(TextWeightSchema, {
      regular: { root: { fontWeight: Weight.regular } },
      medium: { root: { fontWeight: Weight.medium } },
      semibold: { root: { fontWeight: Weight.semibold } }
    }),
    mono: Variant.makeFlag({ root: { fontFamily: Font.mono } }),
    truncate: Variant.makeFlag({ root: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
    caps: Variant.makeFlag({ root: { textTransform: "uppercase" } })
  }
})
