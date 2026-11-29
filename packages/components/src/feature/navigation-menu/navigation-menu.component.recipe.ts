import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { OrientationSchema } from "../../platform/scale/scales.schema.ts"
import { NavigationMenuParts } from "./navigation-menu.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const NavigationMenuRecipe = Recipe.make(NavigationMenuParts)({
  base: {
    root: { fontFamily: Tokens.Font("body") },
    list: {
      display: Style.Display.Flex,
      gap: Tokens.Spacing(1),
      margin: Style.Length.Zero,
      padding: Style.Length.Zero
    },
    link: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      paddingBlock: Tokens.Spacing(2),
      paddingInline: Tokens.Spacing(3),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Colors("fgMuted"),
      textDecoration: Style.TextDecoration.None,
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { color: Tokens.Colors("fg"), background: Tokens.Colors("surfaceMuted") },
        active: { color: Tokens.Colors("fg"), background: Tokens.Colors("surfaceMuted") }
      }
    }
  },
  variants: {
    orientation: Variant.make(
      OrientationSchema,
      {
        horizontal: { list: { flexDirection: Style.FlexDirection.Row } },
        vertical: { list: { flexDirection: Style.FlexDirection.Column } }
      },
      { default: "horizontal" }
    )
  }
})
