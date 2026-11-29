import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { PreviewCardParts } from "./preview-card.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const PreviewCardBaseRecipe = Recipe.make(PreviewCardParts)({
  base: {
    trigger: {
      color: Tokens.Accent({ value: 9 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      states: { hover: { color: Tokens.Gray({ value: 12 }) } }
    },
    positioner: { background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }) },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Tokens.Size({ value: "popup" }),
      maxWidth: Style.Length.Fill,
      padding: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      lineHeight: Style.LineHeight({ value: 1.5 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    }
  }
})
