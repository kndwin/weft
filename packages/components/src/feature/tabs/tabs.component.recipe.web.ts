import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { TabsRecipe } from "./tabs.component.recipe.ts"

export const TabsWebRecipe = Recipe.makeOverride(
  TabsRecipe,
  Web.Target
)({
  base: {
    list: {
      borderBottomWidth: Tokens.Stroke("border"),
      borderBottomStyle: "solid",
      borderBottomColor: Tokens.Colors("border")
    },
    tab: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      transitionProperty: "color",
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
      bottom: TokenLength.makeCalc`-1 * ${Tokens.Stroke("border")}`,
      left: TokenLength.makeCalc`var(--active-tab-left)`,
      width: TokenLength.makeCalc`var(--active-tab-width)`,
      borderRadius: Tokens.Radius("full"),
      transitionProperty: "left, width"
    },
    panel: { outlineStyle: "none" }
  }
})
