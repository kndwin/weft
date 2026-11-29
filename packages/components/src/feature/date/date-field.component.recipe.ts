import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { DateFieldParts } from "./date-field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const DateFieldBaseRecipe = Recipe.make(DateFieldParts)({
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
    group: { display: Style.Display.Flex, gap: Tokens.Spacing({ value: 2 }) },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      height: Tokens.Size({ value: "control2" }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { borderColor: Tokens.Colors({ value: "fgMuted" }) },
        invalid: { borderColor: Tokens.Colors({ value: "danger" }) }
      }
    },
    trigger: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "control2" }),
      height: Tokens.Size({ value: "control2" }),
      padding: Style.Length.Zero,
      color: Tokens.Colors({ value: "fgMuted" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      states: {
        hover: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) },
        open: { background: Tokens.Colors({ value: "surfaceMuted" }), color: Tokens.Colors({ value: "fg" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      padding: Tokens.Spacing({ value: 3 }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    }
  }
})
