import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { SelectParts } from "./select.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const SelectRecipe = Recipe.make(SelectParts)({
  base: {
    root: { display: Style.Display.InlineFlex, width: Style.Length.Fill, maxWidth: Tokens.Size("field") },
    trigger: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2),
      width: Style.Length.Fill,
      paddingInline: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { borderColor: Tokens.Colors("fgMuted") },
        open: { borderColor: Tokens.Colors("accent") },
        placeholder: { color: Tokens.Colors("fgMuted") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    value: {
      overflow: Style.Overflow.Hidden,
      textOverflow: Style.TextOverflow.Ellipsis,
      whiteSpace: Style.WhiteSpace.NoWrap
    },
    icon: { color: Tokens.Colors("fgMuted"), fontSize: Tokens.Text(1) },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxHeight: Tokens.Size("popup"),
      padding: Tokens.Spacing(1),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border")
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2),
      paddingBlock: Tokens.Spacing(2),
      paddingInline: Tokens.Spacing(2),
      states: {
        highlighted: { background: Tokens.Colors("surfaceMuted") },
        selected: { fontWeight: Tokens.Weight("semibold") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: { color: Tokens.Colors("accent") }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      { 1: { trigger: { height: Tokens.Size("control1") } }, 2: { trigger: { height: Tokens.Size("control2") } } },
      { default: "2" }
    )
  }
})
