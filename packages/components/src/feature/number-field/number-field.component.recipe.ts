import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { NumberFieldParts } from "./number-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const NumberFieldBaseRecipe = Recipe.make(NumberFieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "field" }),
      fontFamily: Tokens.Font({ value: "body" }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fg" })
    },
    group: {
      display: Style.Display.Flex,
      height: Tokens.Size({ value: "control2" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      overflow: Style.Overflow.Hidden,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        focused: { borderColor: Tokens.Colors({ value: "ring" }) },
        invalid: { borderColor: Tokens.Colors({ value: "danger" }) }
      }
    },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      textAlign: Style.TextAlign.Center,
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero
    },
    step: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size({ value: "control2" }),
      fontSize: Tokens.Text({ value: 3 }),
      color: Tokens.Colors({ value: "fgMuted" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    }
  }
})
