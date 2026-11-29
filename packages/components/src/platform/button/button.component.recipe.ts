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
            background: Tokens.Accent({ value: 9 }),
            color: Tokens.Accent({ value: "contrast" }),
            borderColor: Tokens.Accent({ value: 9 }),
            states: {
              hover: { background: TokenColor.makeAlpha({ color: Tokens.Accent({ value: 9 }), percent: 88 }) }
            }
          }
        },
        neutral: {
          root: {
            background: Tokens.Gray({ value: 1 }),
            color: Tokens.Gray({ value: 12 }),
            borderColor: Tokens.Gray({ value: 6 }),
            states: {
              hover: { background: Tokens.Gray({ value: 3 }) },
              pressed: {
                borderColor: Tokens.Accent({ value: 9 }),
                background: TokenColor.makeAlpha({ color: Tokens.Accent({ value: 9 }), percent: 8 })
              },
              current: {
                borderColor: Tokens.Accent({ value: 9 }),
                background: TokenColor.makeAlpha({ color: Tokens.Accent({ value: 9 }), percent: 8 })
              }
            }
          }
        },
        danger: {
          root: {
            background: Tokens.Danger({ value: 9 }),
            color: Tokens.Danger({ value: "contrast" }),
            borderColor: Tokens.Danger({ value: 9 }),
            states: {
              hover: { background: TokenColor.makeAlpha({ color: Tokens.Danger({ value: 9 }), percent: 88 }) }
            }
          }
        },
        ghost: {
          root: {
            background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 }),
            color: Tokens.Gray({ value: 11 }),
            borderColor: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 }),
            states: {
              hover: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
              pressed: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
              current: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) }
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
