import * as Recipe from "@weft/design-system/recipe"
import * as Variant from "@weft/design-system/variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import { DialogParts } from "./dialog.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DialogBaseRecipe = Recipe.make(DialogParts)({
  base: {
    backdrop: {
      inset: Style.Length.Zero,
      background: Tokens.BlackA({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    viewport: { inset: Style.Length.Zero, padding: Tokens.Spacing({ value: 4 }) },
    popup: {
      position: Style.Position.Relative,
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 4 }),
      width: Style.Length.Fill,
      padding: Tokens.Spacing({ value: 6 }),
      fontFamily: Tokens.Font.Body,
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    header: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 })
    },
    title: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 4 }),
      fontWeight: Tokens.Weight.Semibold,
      lineHeight: Style.LineHeight({ value: 1.3 })
    },
    description: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 11 }),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    body: { fontSize: Tokens.Text({ value: 2 }), lineHeight: Style.LineHeight({ value: 1.5 }) },
    footer: {
      display: Style.Display.Flex,
      justifyContent: Style.Justify.End,
      flexWrap: Style.FlexWrap.Wrap,
      gap: Tokens.Spacing({ value: 2 })
    },
    close: { position: Style.Position.Absolute, top: Tokens.Spacing({ value: 3 }), right: Tokens.Spacing({ value: 3 }) }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: { popup: { maxWidth: Tokens.Size.Field } },
        2: { popup: { maxWidth: Tokens.Size.Dialog } }
      },
      { default: "2" }
    ),
    wide: Variant.makeFlag({ popup: { maxWidth: Tokens.Size.Content } })
  }
})
