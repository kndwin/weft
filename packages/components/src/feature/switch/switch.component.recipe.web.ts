import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SwitchBaseRecipe } from "./switch.component.recipe.ts"

export const SwitchWebRecipe = Recipe.makeOverride(
  SwitchBaseRecipe,
  Web.Target
)({
  base: {
    root: { cursor: Web.Cursor({ value: "pointer" }) },
    track: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      borderRadius: Tokens.Radius({ value: "full" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["background-color"] }),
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
    thumb: {
      marginInline: TokenLength.makeCalc`(${Tokens.Size({ value: "switchHeight" })} - ${Tokens.Size({ value: "switchThumb" })}) / 2`,
      borderRadius: Tokens.Radius({ value: "full" }),
      boxShadow: Tokens.Shadow({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["transform"] }),
      states: {
        checked: {
          transform: Web.TranslateX({
            value: TokenLength.makeCalc`${Tokens.Size({ value: "switchWidth" })} - ${Tokens.Size({ value: "switchHeight" })}`
          })
        }
      }
    }
  }
})
