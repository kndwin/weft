import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { SelectParts } from "./select.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SelectBaseRecipe = Recipe.make(SelectParts)({
  base: {
    root: { display: Style.Display.InlineFlex, width: Style.Length.Fill, maxWidth: Tokens.Size({ value: "field" }) },
    trigger: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Colors({ value: "fgMuted" }) },
        open: { borderColor: Tokens.Colors({ value: "accent" }) },
        placeholder: { color: Tokens.Colors({ value: "fgMuted" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    value: {
      overflow: Style.Overflow.Hidden,
      textOverflow: Style.TextOverflow.Ellipsis,
      whiteSpace: Style.WhiteSpace.NoWrap
    },
    icon: { color: Tokens.Colors({ value: "fgMuted" }), fontSize: Tokens.Text({ value: 1 }) },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxHeight: Tokens.Size({ value: "popup" }),
      padding: Tokens.Spacing({ value: 1 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" })
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: {
        highlighted: { background: Tokens.Colors({ value: "surfaceMuted" }) },
        selected: { fontWeight: Tokens.Weight({ value: "semibold" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: { color: Tokens.Colors({ value: "accent" }) }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { trigger: { height: Tokens.Size({ value: "control1" }) } },
        2: { trigger: { height: Tokens.Size({ value: "control2" }) } }
      },
      { default: "2" }
    )
  }
})
