import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ButtonParts } from "./button.parts.constant.ts"
import { ControlSizeSchema, ToneSchema } from "../scale/scales.schema.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../token/contract.token.ts"

export const ButtonBaseRecipe = Recipe.make(ButtonParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      whiteSpace: Style.WhiteSpace.NoWrap,
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      textDecoration: Style.TextDecoration.None,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      ToneSchema,
      {
        primary: {
          root: {
            background: Tokens.Colors({ value: "accent" }),
            color: Tokens.Colors({ value: "accentFg" }),
            borderColor: Tokens.Colors({ value: "accent" }),
            states: {
              hover: { background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "accent" }), percent: 88 }) }
            }
          }
        },
        neutral: {
          root: {
            background: Tokens.Colors({ value: "surface" }),
            color: Tokens.Colors({ value: "fg" }),
            borderColor: Tokens.Colors({ value: "border" }),
            states: {
              hover: { background: Tokens.Colors({ value: "surfaceMuted" }) },
              pressed: {
                borderColor: Tokens.Colors({ value: "accent" }),
                background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "accent" }), percent: 8 })
              },
              current: {
                borderColor: Tokens.Colors({ value: "accent" }),
                background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "accent" }), percent: 8 })
              }
            }
          }
        },
        danger: {
          root: {
            background: Tokens.Colors({ value: "danger" }),
            color: Tokens.Colors({ value: "dangerFg" }),
            borderColor: Tokens.Colors({ value: "danger" }),
            states: {
              hover: { background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "danger" }), percent: 88 }) }
            }
          }
        },
        ghost: {
          root: {
            background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "fg" }), percent: 0 }),
            color: Tokens.Colors({ value: "fgMuted" }),
            borderColor: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "fg" }), percent: 0 }),
            states: {
              hover: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) },
              pressed: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) },
              current: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) }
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
        1: { root: { height: Tokens.Size({ value: "control1" }), paddingInline: Tokens.Spacing({ value: 3 }) } },
        2: { root: { height: Tokens.Size({ value: "control2" }), paddingInline: Tokens.Spacing({ value: 4 }) } }
      },
      { default: "2" }
    )
  }
})
