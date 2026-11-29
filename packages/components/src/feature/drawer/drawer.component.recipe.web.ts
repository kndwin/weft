import { themedScrollbar } from "../../platform/scrollbar/scrollbar.constant.ts"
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
      position: Web.Position.Fixed,
      opacity: Web.Calc({ value: [1, "-", Web.Var({ name: "drawer-swipe-progress", fallback: 0 })] }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity"] })
    },
    viewport: { position: Web.Position.Fixed, pointerEvents: Web.PointerEvents.None },
    popup: {
      boxSizing: Web.BoxSizing.BorderBox,
      position: Web.Position.Fixed,
      overflowY: Style.Overflow.Auto,
      ...themedScrollbar,
      pointerEvents: Web.PointerEvents.Auto,
      boxShadow: Tokens.Shadow.Overlay,
      outlineStyle: Web.OutlineStyle.None,
      transform: swipe,
      transitionProperty: Web.TransitionProperty({ value: ["transform"] }),
      transitionTimingFunction: Web.TimingFunction.EaseOut
    },
    handle: { borderRadius: Tokens.Radius.Full }
  },
  variants: {
    side: {
      right: {
        popup: {
          borderLeftWidth: Tokens.Stroke.Border,
          states: {
            starting: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: 100 }) }) },
            ending: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: 100 }) }) }
          }
        }
      },
      left: {
        popup: {
          borderRightWidth: Tokens.Stroke.Border,
          states: {
            starting: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: -100 }) }) },
            ending: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: -100 }) }) }
          }
        }
      },
      bottom: {
        popup: {
          maxHeight: Web.Vh({ value: 100 }),
          borderTopWidth: Tokens.Stroke.Border,
          borderTopLeftRadius: Tokens.Radius.Container,
          borderTopRightRadius: Tokens.Radius.Container,
          states: {
            starting: { transform: Web.TranslateY({ value: Style.Length.Percent({ value: 100 }) }) },
            ending: { transform: Web.TranslateY({ value: Style.Length.Percent({ value: 100 }) }) }
          }
        }
      }
    }
  }
})
