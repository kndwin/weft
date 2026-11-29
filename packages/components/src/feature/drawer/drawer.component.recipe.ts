import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { DrawerSideSchema } from "../../platform/scale/scales.schema.ts"
import { DrawerParts } from "./drawer.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DrawerBaseRecipe = Recipe.make(DrawerParts)({
  base: {
    backdrop: {
      inset: Style.Length.Zero,
      background: Tokens.Colors({ value: "overlay" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    viewport: { inset: Style.Length.Zero },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 4 }),
      padding: Tokens.Spacing({ value: 6 }),
      fontFamily: Tokens.Font({ value: "body" }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion({ value: "fast" })
    },
    title: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 4 }),
      fontWeight: Tokens.Weight({ value: "semibold" })
    },
    description: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fgMuted" }),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    content: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      fontSize: Tokens.Text({ value: 2 }),
      lineHeight: Style.LineHeight({ value: 1.5 })
    },
    footer: { display: Style.Display.Flex, justifyContent: Style.Justify.End, gap: Tokens.Spacing({ value: 2 }) },
    handle: {
      alignSelf: Style.Align.Center,
      width: Tokens.Size({ value: "control2" }),
      height: Tokens.Spacing({ value: 1 }),
      background: Tokens.Colors({ value: "border" })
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
            width: Tokens.Size({ value: "drawer" }),
            maxWidth: Style.Length.Fill
          },
          handle: { display: Style.Display.None }
        },
        left: {
          popup: {
            top: Style.Length.Zero,
            left: Style.Length.Zero,
            bottom: Style.Length.Zero,
            width: Tokens.Size({ value: "drawer" }),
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
