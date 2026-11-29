import * as Recipe from "@weft/design-system/Recipe"
import { FileDropParts } from "./file-drop.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FileDropRecipe = Recipe.make(FileDropParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing(2),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("column"),
      padding: Tokens.Spacing(8),
      fontFamily: Tokens.Font("body"),
      textAlign: Style.TextAlign.Center,
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Dashed,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        over: { borderColor: Tokens.Colors("accent"), background: Tokens.Colors("surfaceMuted") },
        disabled: { opacity: Style.Opacity({ value: 0.6 }) }
      }
    },
    label: { fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("medium"), color: Tokens.Colors("fg") },
    trigger: {
      height: Tokens.Size("control1"),
      paddingInline: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      states: { hover: { background: Tokens.Colors("surfaceMuted") } }
    },
    hint: { margin: Style.Length.Zero, fontSize: Tokens.Text(1), color: Tokens.Colors("fgMuted") }
  }
})
