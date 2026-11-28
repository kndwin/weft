import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Web from "@weft/design-system/Web"
import { ButtonStyle } from "./button.component.style.ts"
import * as Tokens from "../token/contract.token.ts"

export const ButtonWebStyle = Recipe.makeOverride(
  ButtonStyle,
  Web.Target
)({
  base: {
    root: {
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("control"),
      cursor: "pointer",
      transitionProperty: "background-color, color, border-color",
      states: {
        disabled: { cursor: "not-allowed" },
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    }
  },
  variants: {
    tone: {
      primary: { root: { states: { hover: { background: TokenColor.makeAlpha(Tokens.Colors("accent"), 88) } } } },
      neutral: { root: { states: { hover: { background: Tokens.Colors("surfaceMuted") } } } },
      danger: { root: { states: { hover: { background: TokenColor.makeAlpha(Tokens.Colors("danger"), 88) } } } },
      ghost: {
        root: {
          boxShadow: "none",
          states: { hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") } }
        }
      }
    }
  }
})
