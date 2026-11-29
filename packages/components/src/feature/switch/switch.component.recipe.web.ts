import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SwitchRecipe } from "./switch.component.recipe.ts"

export const SwitchWebRecipe = Recipe.makeOverride(
  SwitchRecipe,
  Web.Target
)({
  base: {
    root: { cursor: "pointer" },
    track: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("full"),
      cursor: "pointer",
      transitionProperty: "background-color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    },
    thumb: {
      marginInline: TokenLength.makeCalc`(${Tokens.Size("switchHeight")} - ${Tokens.Size("switchThumb")}) / 2`,
      borderRadius: Tokens.Radius("full"),
      boxShadow: Tokens.Shadow("control"),
      transitionProperty: "transform",
      states: {
        checked: { transform: `translateX(calc(${Tokens.Size("switchWidth")} - ${Tokens.Size("switchHeight")}))` }
      }
    }
  }
})
