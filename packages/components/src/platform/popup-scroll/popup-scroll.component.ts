import { ScrollArea as KitScrollArea } from "@effect/ui-kit/ScrollArea"
import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { getRecipeClasses } from "@weft/engine-html-css/classes"
import { PopupScrollWebRecipe } from "./popup-scroll.component.recipe.web.ts"

export const PopupScroll = <Msg>(h: Html.H<Msg>, children: ReadonlyArray<Input<Msg, any>>) => {
  const classes = getRecipeClasses({ recipe: PopupScrollWebRecipe, props: {} })
  return KitScrollArea(h, {
    view: (area) =>
      area
        .root(h.div.class(classes.root))
        .children(
          area.viewport(h.div.class(classes.viewport)).children(area.content(h.div).children(...children)),
          area.scrollbar({ element: h.div.class(classes.scrollbar), thumb: h.div.class(classes.thumb) })
        )
  })
}
