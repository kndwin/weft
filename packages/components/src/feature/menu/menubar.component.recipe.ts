import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { MenubarParts } from "./menubar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenubarBaseRecipe = Recipe.make(MenubarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing({ value: 1 }),
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" })
    },
    trigger: {
      height: Tokens.Size({ value: "control1" }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fg" }),
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { background: Tokens.Colors({ value: "surfaceMuted" }) },
        open: { background: Tokens.Colors({ value: "surfaceMuted" }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    }
  }
})
