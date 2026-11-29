import { themedScrollbar } from "../../platform/scrollbar/scrollbar.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DialogBaseRecipe } from "./dialog.component.recipe.ts"

export const DialogWebRecipe = Recipe.makeOverride(
  DialogBaseRecipe,
  Web.Target
)({
  base: {
    backdrop: {
      position: Web.Position.Fixed,
      transitionProperty: Web.TransitionProperty({ value: ["opacity"] })
    },
    viewport: {
      position: Web.Position.Fixed,
      display: Web.Display.Grid,
      placeItems: Web.PlaceItems.Center,
      overflowY: Style.Overflow.Auto,
      ...themedScrollbar
    },
    popup: {
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Tokens.Radius.Container,
      boxShadow: Tokens.Shadow.Overlay,
      outlineStyle: Web.OutlineStyle.None,
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    },
    header: { paddingInlineEnd: Tokens.Spacing({ value: 6 }) }
  }
})
