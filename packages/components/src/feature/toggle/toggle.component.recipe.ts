import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { ToggleParts } from "./toggle.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToggleBaseRecipe = Recipe.make(ToggleParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fgMuted" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "border" }), percent: 0 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) },
        pressed: {
          background: Tokens.Colors({ value: "surfaceMuted" }),
          color: Tokens.Colors({ value: "fg" }),
          borderColor: Tokens.Colors({ value: "border" })
        },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: {
          root: {
            minWidth: Tokens.Size({ value: "control1" }),
            height: Tokens.Size({ value: "control1" }),
            paddingInline: Tokens.Spacing({ value: 2 })
          }
        },
        2: {
          root: {
            minWidth: Tokens.Size({ value: "control2" }),
            height: Tokens.Size({ value: "control2" }),
            paddingInline: Tokens.Spacing({ value: 3 })
          }
        }
      },
      { default: "2" }
    )
  }
})
