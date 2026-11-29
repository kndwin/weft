import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CodeBlockRecipe } from "./code-block.component.recipe.ts"

export const CodeBlockWebRecipe = Recipe.makeOverride(
  CodeBlockRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius("container") },
    header: {
      borderBottomWidth: Tokens.Stroke("border"),
      borderBottomStyle: "solid",
      borderBottomColor: Tokens.Code("border")
    },
    copy: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      transitionProperty: "background-color, color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineColor: Tokens.Colors("ring")
        },
        floating: { zIndex: 1 }
      }
    },
    content: {
      tabSize: 2,
      states: {
        wrap: { overflowWrap: "anywhere" },
        focusVisible: { outline: "none" },
        collapsed: { maxHeight: TokenLength.makeCalc`${Tokens.Size("header")} * 2` }
      }
    },
    expand: {
      insetInline: 0,
      backgroundImage: `linear-gradient(to bottom, ${TokenColor.makeAlpha(Tokens.Code("surface"), 0)}, ${Tokens.Code("surface")})`
    },
    expandButton: {
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("control"),
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    },
    lineNumber: { display: "inline-block", userSelect: "none" }
  }
})
