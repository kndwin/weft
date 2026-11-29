import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { TextParts } from "./text.parts.constant.ts"
import { TextSizeSchema, TextToneSchema, TextWeightSchema } from "../../platform/scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const TextRecipe = Recipe.make(TextParts)({
  base: { root: { margin: Style.Length.Zero, minWidth: Style.Length.Zero } },
  variants: {
    size: Variant.make(TextSizeSchema, {
      1: { root: { fontSize: Tokens.Text(1), lineHeight: Style.LineHeight({ value: 1.5 }) } },
      2: { root: { fontSize: Tokens.Text(2), lineHeight: Style.LineHeight({ value: 1.55 }) } },
      3: { root: { fontSize: Tokens.Text(3), lineHeight: Style.LineHeight({ value: 1.6 }) } },
      4: { root: { fontSize: Tokens.Text(4), lineHeight: Style.LineHeight({ value: 1.55 }) } },
      5: { root: { fontSize: Tokens.Text(5), lineHeight: Style.LineHeight({ value: 1.35 }) } },
      6: { root: { fontSize: Tokens.Text(6), lineHeight: Style.LineHeight({ value: 1.2 }) } }
    }),
    tone: Variant.make(TextToneSchema, {
      default: { root: { color: Tokens.Colors("fg") } },
      muted: { root: { color: Tokens.Colors("fgMuted") } },
      accent: { root: { color: Tokens.Colors("accent") } },
      danger: { root: { color: Tokens.Colors("danger") } }
    }),
    weight: Variant.make(TextWeightSchema, {
      regular: { root: { fontWeight: Tokens.Weight("regular") } },
      medium: { root: { fontWeight: Tokens.Weight("medium") } },
      semibold: { root: { fontWeight: Tokens.Weight("semibold") } }
    }),
    mono: Variant.makeFlag({ root: { fontFamily: Tokens.Font("mono") } }),
    truncate: Variant.makeFlag({
      root: {
        overflow: Style.Overflow.Hidden,
        textOverflow: Style.TextOverflow.Ellipsis,
        whiteSpace: Style.WhiteSpace.NoWrap
      }
    }),
    caps: Variant.makeFlag({ root: { textTransform: Style.TextTransform.Uppercase } })
  }
})
