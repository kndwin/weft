import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { DialogParts } from "./dialog.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DialogRecipe = Recipe.make(DialogParts)({
  base: {
    backdrop: {
      inset: Style.Length.Zero,
      background: Tokens.Colors("overlay"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    viewport: { inset: Style.Length.Zero, padding: Tokens.Spacing(4) },
    popup: {
      position: Style.Position.Relative,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(4),
      width: Style.Length.Fill,
      padding: Tokens.Spacing(6),
      fontFamily: Tokens.Font("body"),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    header: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, gap: Tokens.Spacing(2) },
    title: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text(4),
      fontWeight: Tokens.Weight("semibold"),
      lineHeight: Style.LineHeight({ value: 1.3 })
    },
    description: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fgMuted"),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    body: { fontSize: Tokens.Text(2), lineHeight: Style.LineHeight({ value: 1.5 }) },
    footer: {
      display: Style.Display.Flex,
      justifyContent: Style.Justify.End,
      flexWrap: Style.FlexWrap.Wrap,
      gap: Tokens.Spacing(2)
    },
    close: { position: Style.Position.Absolute, top: Tokens.Spacing(3), right: Tokens.Spacing(3) }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      { 1: { popup: { maxWidth: Tokens.Size("field") } }, 2: { popup: { maxWidth: Tokens.Size("dialog") } } },
      { default: "2" }
    ),
    wide: Variant.makeFlag({ popup: { maxWidth: Tokens.Size("content") } })
  }
})
