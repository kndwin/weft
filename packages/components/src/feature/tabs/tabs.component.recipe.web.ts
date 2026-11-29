import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { TabsBaseRecipe } from "./tabs.component.recipe.ts"

export const TabsWebRecipe = Recipe.makeOverride(
  TabsBaseRecipe,
  Web.Target
)({
  base: {
    list: {
      borderBottomWidth: Tokens.Stroke({ value: "border" }),
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Colors({ value: "border" })
    },
    tab: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["color"] }),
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
      bottom: TokenLength.makeCalc`-1 * ${Tokens.Stroke({ value: "border" })}`,
      left: TokenLength.makeCalc`var(--active-tab-left)`,
      width: TokenLength.makeCalc`var(--active-tab-width)`,
      borderRadius: Tokens.Radius({ value: "full" }),
      transitionProperty: Web.TransitionProperty({ value: ["left", "width"] })
    },
    panel: { outlineStyle: Web.OutlineStyle({ value: "none" }) }
  }
})
