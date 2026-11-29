import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CodeBlockBaseRecipe } from "./code-block.component.recipe.ts"

export const CodeBlockWebRecipe = Recipe.makeOverride(
  CodeBlockBaseRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius({ value: "container" }) },
    header: {
      borderBottomWidth: Tokens.Stroke({ value: "border" }),
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Code({ value: "border" })
    },
    copy: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        floating: { zIndex: Web.ZIndex({ value: 1 }) }
      }
    },
    content: {
      tabSize: Web.TabSize({ value: 2 }),
      states: {
        wrap: { overflowWrap: Web.OverflowWrap({ value: "anywhere" }) },
        focusVisible: { outline: Web.Outline({ value: "none" }) },
        collapsed: { maxHeight: TokenLength.makeCalc`${Tokens.Size({ value: "header" })} * 2` }
      }
    },
    expand: {
      insetInline: Style.Length.Zero,
      backgroundImage: Web.LinearGradient({
        direction: "to bottom",
        stops: [
          TokenColor.makeAlpha({ color: Tokens.Code({ value: "surface" }), percent: 0 }),
          Tokens.Code({ value: "surface" })
        ]
      })
    },
    expandButton: {
      borderRadius: Tokens.Radius({ value: "control" }),
      boxShadow: Tokens.Shadow({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        }
      }
    },
    lineNumber: { display: Web.Display({ value: "inline-block" }), userSelect: Web.UserSelect({ value: "none" }) }
  }
})
