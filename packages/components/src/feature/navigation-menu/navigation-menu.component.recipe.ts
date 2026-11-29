import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { OrientationSchema } from "../../platform/scale/scales.schema.ts"
import { NavigationMenuParts } from "./navigation-menu.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const NavigationMenuBaseRecipe = Recipe.make(NavigationMenuParts)({
  base: {
    root: { fontFamily: Tokens.Font({ value: "body" }) },
    list: {
      display: Style.Display.Flex,
      gap: Tokens.Spacing({ value: 1 }),
      margin: Style.Length.Zero,
      padding: Style.Length.Zero
    },
    link: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Gray({ value: 11 }),
      textDecoration: Style.TextDecoration.None,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { color: Tokens.Gray({ value: 12 }), background: Tokens.Gray({ value: 3 }) },
        active: { color: Tokens.Gray({ value: 12 }), background: Tokens.Gray({ value: 3 }) }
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
