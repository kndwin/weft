import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { RadioGroupBaseRecipe } from "./radio-group.component.recipe.ts"

export const RadioGroupWebRecipe = Recipe.makeOverride(
  RadioGroupBaseRecipe,
  Web.Target
)({
  base: {
    item: { cursor: Web.Cursor({ value: "pointer" }) },
    radio: {
      display: Web.Display({ value: "inline-grid" }),
      placeItems: Web.PlaceItems({ value: "center" }),
      borderRadius: Tokens.Radius({ value: "full" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    },
    indicator: {
      width: TokenLength.makeCalc`${Tokens.Size({ value: "check" })} / 2`,
      height: TokenLength.makeCalc`${Tokens.Size({ value: "check" })} / 2`,
      borderRadius: Tokens.Radius({ value: "full" })
    }
  }
})
