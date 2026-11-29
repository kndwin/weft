import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { ToggleParts } from "./toggle.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToggleRecipe = Recipe.make(ToggleParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing(2),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Colors("fgMuted"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: TokenColor.makeAlpha(Tokens.Colors("border"), 0),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
        pressed: {
          background: Tokens.Colors("surfaceMuted"),
          color: Tokens.Colors("fg"),
          borderColor: Tokens.Colors("border")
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
          root: { minWidth: Tokens.Size("control1"), height: Tokens.Size("control1"), paddingInline: Tokens.Spacing(2) }
        },
        2: {
          root: { minWidth: Tokens.Size("control2"), height: Tokens.Size("control2"), paddingInline: Tokens.Spacing(3) }
        }
      },
      { default: "2" }
    )
  }
})
