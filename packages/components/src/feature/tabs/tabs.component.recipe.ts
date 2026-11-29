import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { TabsParts } from "./tabs.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const TabsRecipe = Recipe.make(TabsParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(4),
      width: Style.Length.Fill,
      fontFamily: Tokens.Font("body")
    },
    list: { position: Style.Position.Relative, display: Style.Display.Flex, gap: Tokens.Spacing(1) },
    tab: {
      height: Tokens.Size("control2"),
      paddingInline: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Colors("fgMuted"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { color: Tokens.Colors("fg") },
        active: { color: Tokens.Colors("fg") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: {
      position: Style.Position.Absolute,
      height: Tokens.Stroke("focus"),
      background: Tokens.Colors("accent"),
      transitionDuration: Tokens.Motion("fast")
    },
    panel: { fontSize: Tokens.Text(2), color: Tokens.Colors("fg"), lineHeight: Style.LineHeight({ value: 1.6 }) }
  }
})
