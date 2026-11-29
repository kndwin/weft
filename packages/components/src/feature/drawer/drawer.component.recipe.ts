import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { DrawerSideSchema } from "../../platform/scale/scales.schema.ts"
import { DrawerParts } from "./drawer.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DrawerRecipe = Recipe.make(DrawerParts)({
  base: {
    backdrop: {
      inset: Style.Length.Zero,
      background: Tokens.Colors("overlay"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    viewport: { inset: Style.Length.Zero },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(4),
      padding: Tokens.Spacing(6),
      fontFamily: Tokens.Font("body"),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion("fast")
    },
    title: { margin: Style.Length.Zero, fontSize: Tokens.Text(4), fontWeight: Tokens.Weight("semibold") },
    description: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fgMuted"),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    content: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      fontSize: Tokens.Text(2),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    footer: { display: Style.Display.Flex, justifyContent: Style.Justify.End, gap: Tokens.Spacing(2) },
    handle: {
      alignSelf: Style.Align.Center,
      width: Tokens.Size("control2"),
      height: Tokens.Spacing(1),
      background: Tokens.Colors("border")
    }
  },
  variants: {
    side: Variant.make(
      DrawerSideSchema,
      {
        right: {
          popup: {
            top: Style.Length.Zero,
            right: Style.Length.Zero,
            bottom: Style.Length.Zero,
            width: Tokens.Size("drawer"),
            maxWidth: Style.Length.Fill
          },
          handle: { display: Style.Display.None }
        },
        left: {
          popup: {
            top: Style.Length.Zero,
            left: Style.Length.Zero,
            bottom: Style.Length.Zero,
            width: Tokens.Size("drawer"),
            maxWidth: Style.Length.Fill
          },
          handle: { display: Style.Display.None }
        },
        bottom: { popup: { left: Style.Length.Zero, right: Style.Length.Zero, bottom: Style.Length.Zero } }
      },
      { default: "right" }
    )
  }
})
