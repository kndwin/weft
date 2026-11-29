import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FileDropRecipe } from "./file-drop.component.recipe.ts"

export const FileDropWebRecipe = Recipe.makeOverride(
  FileDropRecipe,
  Web.Target
)({
  base: {
    root: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("container"),
      transitionProperty: "border-color, background-color"
    },
    trigger: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    }
  }
})
