import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import {
  Colors,
  Font,
  Motion,
  Radius,
  Size,
  Spacing,
  Stroke,
  Text,
  Weight
} from "../../platform/token/contract.token.ts"
import { ToggleParts } from "./toggle.parts.constant.ts"

export const ToggleStyle = Recipe.make(ToggleParts)({
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing[2],
      fontFamily: Font.body,
      fontSize: Text[2],
      fontWeight: Weight.medium,
      color: Colors.fgMuted,
      background: TokenColor.makeAlpha(Colors.surface, 0),
      borderWidth: Stroke.border,
      borderStyle: "solid",
      borderColor: TokenColor.makeAlpha(Colors.border, 0),
      borderRadius: Radius.control,
      cursor: "pointer",
      transitionProperty: "background-color, color",
      transitionDuration: Motion.fast,
      states: {
        hover: { background: Colors.surfaceMuted, color: Colors.fg },
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Stroke.focus,
          outlineOffset: Stroke.focusOffset,
          outlineColor: Colors.ring
        },
        pressed: { background: Colors.surfaceMuted, color: Colors.fg, borderColor: Colors.border },
        disabled: { opacity: 0.5, cursor: "not-allowed" }
      }
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { root: { minWidth: Size.control1, height: Size.control1, paddingInline: Spacing[2] } },
        2: { root: { minWidth: Size.control2, height: Size.control2, paddingInline: Spacing[3] } }
      },
      { default: "2" }
    )
  }
})
