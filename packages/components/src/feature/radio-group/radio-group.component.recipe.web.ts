import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { RadioGroupRecipe } from "./radio-group.component.recipe.ts"

export const RadioGroupWebRecipe = Recipe.makeOverride(
  RadioGroupRecipe,
  Web.Target
)({
  base: {
    item: { cursor: "pointer" },
    radio: {
      display: "inline-grid",
      placeItems: "center",
      borderRadius: Tokens.Radius("full"),
      cursor: "pointer",
      transitionProperty: "border-color",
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
    indicator: {
      width: TokenLength.makeCalc`${Tokens.Size("check")} / 2`,
      height: TokenLength.makeCalc`${Tokens.Size("check")} / 2`,
      borderRadius: Tokens.Radius("full")
    }
  }
})
