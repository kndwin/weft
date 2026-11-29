import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SliderBaseRecipe } from "./slider.component.recipe.ts"

export const SliderWebRecipe = Recipe.makeOverride(
  SliderBaseRecipe,
  Web.Target
)({
  base: {
    control: { touchAction: Web.TouchAction({ value: "none" }), cursor: Web.Cursor({ value: "pointer" }) },
    track: { borderRadius: Tokens.Radius({ value: "full" }) },
    indicator: {
      left: TokenLength.makeCalc`var(--slider-indicator-start)`,
      width: TokenLength.makeCalc`var(--slider-indicator-size)`,
      borderRadius: Tokens.Radius({ value: "full" })
    },
    thumb: {
      top: TokenLength.makeCalc`${Tokens.Size({ value: "sliderTrack" })} / 2`,
      left: TokenLength.makeCalc`var(--slider-thumb-position)`,
      transform: Web.Translate({ x: Style.Length.Percent({ value: -50 }), y: Style.Length.Percent({ value: -50 }) }),
      borderRadius: Tokens.Radius({ value: "full" }),
      boxShadow: Tokens.Shadow({ value: "control" }),
      states: {
        focus: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        dragging: { cursor: Web.Cursor({ value: "grabbing" }) }
      }
    }
  }
})
