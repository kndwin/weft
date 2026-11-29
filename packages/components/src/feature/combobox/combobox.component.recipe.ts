import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { ComboboxParts } from "./combobox.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ComboboxBaseRecipe = Recipe.make(ComboboxParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "field" }),
      fontFamily: Tokens.Font({ value: "body" })
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fg" })
    },
    group: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size({ value: "control2" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        focused: { borderColor: Tokens.Colors({ value: "ring" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      height: Style.Length.Fill,
      padding: Style.Length.Zero,
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero
    },
    button: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size({ value: "control2" }),
      height: Style.Length.Fill,
      padding: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fgMuted" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: { hover: { color: Tokens.Colors({ value: "fg" }) } }
    },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxHeight: Tokens.Size({ value: "popup" }),
      padding: Tokens.Spacing({ value: 1 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    list: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column },
    empty: {
      padding: Tokens.Spacing({ value: 2 }),
      color: Tokens.Colors({ value: "fgMuted" }),
      states: { blank: { display: Style.Display.None } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: {
        highlighted: { background: Tokens.Colors({ value: "surfaceMuted" }) },
        selected: { fontWeight: Tokens.Weight({ value: "medium" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: { color: Tokens.Colors({ value: "accent" }) }
  }
})
