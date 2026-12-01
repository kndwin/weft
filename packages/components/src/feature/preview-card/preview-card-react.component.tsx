import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { PreviewCardWebRecipe } from "./preview-card.component.recipe.web.ts"

const Trigger = ReactStyle.make(PreviewCardWebRecipe, { slot: "trigger" })(BasePreviewCard.Trigger)
const Positioner = ReactStyle.make(PreviewCardWebRecipe, { slot: "positioner" })(BasePreviewCard.Positioner)
const Popup = ReactStyle.make(PreviewCardWebRecipe, { slot: "popup" })(BasePreviewCard.Popup)

export const PreviewCardReact = ({
  trigger,
  href,
  children,
  side,
  container,
  ...root
}: Omit<BasePreviewCard.Root.Props, "children"> & {
  readonly trigger: ReactNode
  readonly href: string
  readonly children: ReactNode
  readonly side?: "top" | "bottom" | "left" | "right" | undefined
  readonly container?: BasePreviewCard.Portal.Props["container"]
}) => (
  <BasePreviewCard.Root {...root}>
    <Trigger href={href}>{trigger}</Trigger>
    <BasePreviewCard.Portal container={container}>
      <Positioner side={side ?? "bottom"} sideOffset={8}>
        <Popup>{children}</Popup>
      </Positioner>
    </BasePreviewCard.Portal>
  </BasePreviewCard.Root>
)
