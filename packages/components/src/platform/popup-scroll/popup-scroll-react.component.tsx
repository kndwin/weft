import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { PopupScrollWebRecipe } from "./popup-scroll.component.recipe.web.ts"

export const PopupScrollReact = ({ children }: { readonly children: ReactNode }) => {
  const classes = getRecipeClasses({ recipe: PopupScrollWebRecipe, props: {} })
  return (
    <BaseScrollArea.Root className={classes.root}>
      <BaseScrollArea.Viewport className={classes.viewport}>
        <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar className={classes.scrollbar}>
        <BaseScrollArea.Thumb className={classes.thumb} />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  )
}
