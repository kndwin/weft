import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SliderRecipe } from "./slider.component.recipe.ts"

export const SliderWebRecipe = Recipe.makeOverride(
  SliderRecipe,
  Web.Target
)({
  base: {
    control: { touchAction: "none", cursor: "pointer" },
    track: { borderRadius: Tokens.Radius("full") },
    indicator: {
      left: TokenLength.makeCalc`var(--slider-indicator-start)`,
      width: TokenLength.makeCalc`var(--slider-indicator-size)`,
      borderRadius: Tokens.Radius("full")
    },
    thumb: {
      top: TokenLength.makeCalc`${Tokens.Size("sliderTrack")} / 2`,
      left: TokenLength.makeCalc`var(--slider-thumb-position)`,
      transform: "translate(-50%, -50%)",
      borderRadius: Tokens.Radius("full"),
      boxShadow: Tokens.Shadow("control"),
      states: {
        focus: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        dragging: { cursor: "grabbing" }
      }
    }
  }
})
