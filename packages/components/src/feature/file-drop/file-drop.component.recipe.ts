import * as Recipe from "@weft/design-system/Recipe"
import { FileDropParts } from "./file-drop.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FileDropBaseRecipe = Recipe.make(FileDropParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "column" }),
      padding: Tokens.Spacing({ value: 8 }),
      fontFamily: Tokens.Font({ value: "body" }),
      textAlign: Style.TextAlign.Center,
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Dashed,
      borderColor: Tokens.Colors({ value: "border" }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        over: { borderColor: Tokens.Colors({ value: "accent" }), background: Tokens.Colors({ value: "surfaceMuted" }) },
        disabled: { opacity: Style.Opacity({ value: 0.6 }) }
      }
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fg" })
    },
    trigger: {
      height: Tokens.Size({ value: "control1" }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      states: { hover: { background: Tokens.Colors({ value: "surfaceMuted" }) } }
    },
    hint: { margin: Style.Length.Zero, fontSize: Tokens.Text({ value: 1 }), color: Tokens.Colors({ value: "fgMuted" }) }
  }
})
