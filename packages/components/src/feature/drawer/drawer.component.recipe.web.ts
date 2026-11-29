import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"

const swipe = "translate(var(--drawer-swipe-movement-x, 0%), var(--drawer-swipe-movement-y, 0%))"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DrawerRecipe } from "./drawer.component.recipe.ts"

export const DrawerWebRecipe = Recipe.makeOverride(
  DrawerRecipe,
  Web.Target
)({
  base: {
    backdrop: {
      position: "fixed",
      opacity: "calc(1 - var(--drawer-swipe-progress, 0))",
      transitionProperty: "opacity"
    },
    viewport: { position: "fixed", pointerEvents: "none" },
    popup: {
      boxSizing: "border-box",
      position: "fixed",
      overflowY: "auto",
      pointerEvents: "auto",
      boxShadow: Tokens.Shadow("overlay"),
      outlineStyle: "none",
      transform: swipe,
      transitionProperty: "transform",
      transitionTimingFunction: "ease-out"
    },
    handle: { borderRadius: Tokens.Radius("full") }
  },
  variants: {
    side: {
      right: {
        popup: {
          borderLeftWidth: Tokens.Stroke("border"),
          states: { starting: { transform: "translateX(100%)" }, ending: { transform: "translateX(100%)" } }
        }
      },
      left: {
        popup: {
          borderRightWidth: Tokens.Stroke("border"),
          states: { starting: { transform: "translateX(-100%)" }, ending: { transform: "translateX(-100%)" } }
        }
      },
      bottom: {
        popup: {
          maxHeight: "100vh",
          borderTopWidth: Tokens.Stroke("border"),
          borderTopLeftRadius: Tokens.Radius("container"),
          borderTopRightRadius: Tokens.Radius("container"),
          states: { starting: { transform: "translateY(100%)" }, ending: { transform: "translateY(100%)" } }
        }
      }
    }
  }
})
