import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"

const swipe = Web.Translate({
  x: Web.Var({ name: "drawer-swipe-movement-x", fallback: Style.Length.Percent({ value: 0 }) }),
  y: Web.Var({ name: "drawer-swipe-movement-y", fallback: Style.Length.Percent({ value: 0 }) })
})
import * as Tokens from "../../platform/token/contract.token.ts"
import { DrawerBaseRecipe } from "./drawer.component.recipe.ts"

export const DrawerWebRecipe = Recipe.makeOverride(
  DrawerBaseRecipe,
  Web.Target
)({
  base: {
    backdrop: {
      position: Web.Position({ value: "fixed" }),
      opacity: Web.Calc({ value: [1, "-", Web.Var({ name: "drawer-swipe-progress", fallback: 0 })] }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity"] })
    },
    viewport: { position: Web.Position({ value: "fixed" }), pointerEvents: Web.PointerEvents({ value: "none" }) },
    popup: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      position: Web.Position({ value: "fixed" }),
      overflowY: Style.Overflow.Auto,
      pointerEvents: Web.PointerEvents({ value: "auto" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      transform: swipe,
      transitionProperty: Web.TransitionProperty({ value: ["transform"] }),
      transitionTimingFunction: Web.TimingFunction({ value: "ease-out" })
    },
    handle: { borderRadius: Tokens.Radius({ value: "full" }) }
  },
  variants: {
    side: {
      right: {
        popup: {
          borderLeftWidth: Tokens.Stroke({ value: "border" }),
          states: {
            starting: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: 100 }) }) },
            ending: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: 100 }) }) }
          }
        }
      },
      left: {
        popup: {
          borderRightWidth: Tokens.Stroke({ value: "border" }),
          states: {
            starting: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: -100 }) }) },
            ending: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: -100 }) }) }
          }
        }
      },
      bottom: {
        popup: {
          maxHeight: Web.Vh({ value: 100 }),
          borderTopWidth: Tokens.Stroke({ value: "border" }),
          borderTopLeftRadius: Tokens.Radius({ value: "container" }),
          borderTopRightRadius: Tokens.Radius({ value: "container" }),
          states: {
            starting: { transform: Web.TranslateY({ value: Style.Length.Percent({ value: 100 }) }) },
            ending: { transform: Web.TranslateY({ value: Style.Length.Percent({ value: 100 }) }) }
          }
        }
      }
    }
  }
})
