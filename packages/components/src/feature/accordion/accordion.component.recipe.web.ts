import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AccordionBaseRecipe } from "./accordion.component.recipe.ts"

export const AccordionWebRecipe = Recipe.makeOverride(
  AccordionBaseRecipe,
  Web.Target
)({
  base: {
    item: {
      borderBottomWidth: Tokens.Stroke({ value: "border" }),
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Gray({ value: 6 })
    },
    trigger: {
      cursor: Web.Cursor({ value: "pointer" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Accent({ value: 8 })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    },
    icon: { transitionProperty: Web.TransitionProperty({ value: ["transform"] }) },
    panel: {
      height: TokenLength.makeCalc`var(--accordion-panel-height)`,
      transitionProperty: Web.TransitionProperty({ value: ["height"] })
    }
  }
})
