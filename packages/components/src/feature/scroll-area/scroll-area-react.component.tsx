import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { CSSProperties, ReactNode } from "react"
import { ScrollAreaWebRecipe } from "./scroll-area.component.recipe.web.ts"

const Root = ReactStyle.make(ScrollAreaWebRecipe)(BaseScrollArea.Root)
const Viewport = ReactStyle.make(ScrollAreaWebRecipe, { slot: "viewport" })(BaseScrollArea.Viewport)
const Content = ReactStyle.make(ScrollAreaWebRecipe, { slot: "content" })(BaseScrollArea.Content)
const Scrollbar = ReactStyle.make(ScrollAreaWebRecipe, { slot: "scrollbar" })(BaseScrollArea.Scrollbar)
const Thumb = ReactStyle.make(ScrollAreaWebRecipe, { slot: "thumb" })(BaseScrollArea.Thumb)

export const ScrollAreaReact = ({
  children,
  label,
  maxHeight,
  bare,
  style,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "style" | "as"> & {
  readonly children: ReactNode
  readonly label?: string | undefined
  readonly maxHeight?: string | undefined
  readonly style?: CSSProperties | undefined
}) => (
  <Root
    {...root}
    bare={bare}
    style={Match.value(maxHeight).pipe(
      Match.when(undefined, () => style),
      Match.orElse((height) => ({ ...style, "--scroll-area-max-height": height }) as CSSProperties)
    )}
  >
    <Viewport bare={bare} aria-label={label}>
      <Content bare={bare}>{children}</Content>
    </Viewport>
    <Scrollbar bare={bare}>
      <Thumb bare={bare} />
    </Scrollbar>
    <Scrollbar bare={bare} orientation="horizontal">
      <Thumb bare={bare} />
    </Scrollbar>
  </Root>
)
