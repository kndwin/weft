import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ButtonParts } from "./button.parts.constant.ts"
import { ControlSizeSchema, ToneSchema } from "../scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../token/contract.token.ts"

export const ButtonRecipe = Recipe.make(ButtonParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing(2),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      whiteSpace: Style.WhiteSpace.NoWrap,
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      textDecoration: Style.TextDecoration.None,
      transitionDuration: Tokens.Motion("fast"),
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      ToneSchema,
      {
        primary: {
          root: {
            background: Tokens.Colors("accent"),
            color: Tokens.Colors("accentFg"),
            borderColor: Tokens.Colors("accent"),
            states: { hover: { background: TokenColor.makeAlpha(Tokens.Colors("accent"), 88) } }
          }
        },
        neutral: {
          root: {
            background: Tokens.Colors("surface"),
            color: Tokens.Colors("fg"),
            borderColor: Tokens.Colors("border"),
            states: {
              hover: { background: Tokens.Colors("surfaceMuted") },
              pressed: {
                borderColor: Tokens.Colors("accent"),
                background: TokenColor.makeAlpha(Tokens.Colors("accent"), 8)
              },
              current: {
                borderColor: Tokens.Colors("accent"),
                background: TokenColor.makeAlpha(Tokens.Colors("accent"), 8)
              }
            }
          }
        },
        danger: {
          root: {
            background: Tokens.Colors("danger"),
            color: Tokens.Colors("dangerFg"),
            borderColor: Tokens.Colors("danger"),
            states: { hover: { background: TokenColor.makeAlpha(Tokens.Colors("danger"), 88) } }
          }
        },
        ghost: {
          root: {
            background: TokenColor.makeAlpha(Tokens.Colors("fg"), 0),
            color: Tokens.Colors("fgMuted"),
            borderColor: TokenColor.makeAlpha(Tokens.Colors("fg"), 0),
            states: {
              hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
              pressed: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
              current: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") }
            }
          }
        }
      },
      { default: "neutral" }
    ),
    fill: Variant.makeFlag({ root: { width: Style.Length.Fill, justifyContent: Style.Justify.Start } }),
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { root: { height: Tokens.Size("control1"), paddingInline: Tokens.Spacing(3) } },
        2: { root: { height: Tokens.Size("control2"), paddingInline: Tokens.Spacing(4) } }
      },
      { default: "2" }
    )
  }
})
