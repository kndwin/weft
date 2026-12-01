import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { PopupScrollWebRecipe } from "./popup-scroll.component.recipe.web.ts"

const Root = ReactStyle.make(PopupScrollWebRecipe)(BaseScrollArea.Root)
const Viewport = ReactStyle.make(PopupScrollWebRecipe, { slot: "viewport" })(BaseScrollArea.Viewport)
const Scrollbar = ReactStyle.make(PopupScrollWebRecipe, { slot: "scrollbar" })(BaseScrollArea.Scrollbar)
const Thumb = ReactStyle.make(PopupScrollWebRecipe, { slot: "thumb" })(BaseScrollArea.Thumb)

export const PopupScrollReact = ({ children }: { readonly children: ReactNode }) => (
  <Root>
    <Viewport>
      <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
    </Viewport>
    <Scrollbar>
      <Thumb />
    </Scrollbar>
  </Root>
)
