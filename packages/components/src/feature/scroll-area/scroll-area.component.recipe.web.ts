import * as Style from "@weft/design-system/style"
import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ScrollAreaBaseRecipe } from "./scroll-area.component.recipe.ts"

const maxHeight = Web.Var({ name: "scroll-area-max-height", fallback: Style.Length.Fill })

export const ScrollAreaWebRecipe = Recipe.makeOverride(
  ScrollAreaBaseRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius.Control },
    viewport: { outlineStyle: Web.OutlineStyle.None },
    scrollbar: { transitionProperty: Web.TransitionProperty({ value: ["opacity"] }) },
    thumb: { borderRadius: Tokens.Radius.Full }
  },
  variants: {
    bare: {
      true: {
        root: { borderRadius: Style.Length.Zero, maxHeight: maxHeight },
        viewport: { maxHeight: maxHeight }
      }
    }
  }
})
