import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { TabsParts } from "./tabs.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const TabsBaseRecipe = Recipe.make(TabsParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 4 }),
      width: Style.Length.Fill,
      fontFamily: Tokens.Font({ value: "body" })
    },
    list: { position: Style.Position.Relative, display: Style.Display.Flex, gap: Tokens.Spacing({ value: 1 }) },
    tab: {
      height: Tokens.Size({ value: "control2" }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fgMuted" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { color: Tokens.Colors({ value: "fg" }) },
        active: { color: Tokens.Colors({ value: "fg" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: {
      position: Style.Position.Absolute,
      height: Tokens.Stroke({ value: "focus" }),
      background: Tokens.Colors({ value: "accent" }),
      transitionDuration: Tokens.Motion({ value: "fast" })
    },
    panel: {
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      lineHeight: Style.LineHeight({ value: 1.6 })
    }
  }
})
