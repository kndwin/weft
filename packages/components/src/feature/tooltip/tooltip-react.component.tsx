import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { TooltipWebRecipe } from "./tooltip.component.recipe.web.ts"

const Trigger = ReactStyle.make(ButtonWebRecipe)(BaseTooltip.Trigger)
const Positioner = ReactStyle.make(TooltipWebRecipe, { slot: "positioner" })(BaseTooltip.Positioner)
const Popup = ReactStyle.make(TooltipWebRecipe, { slot: "popup" })(BaseTooltip.Popup)

export const TooltipReact = ({
  label,
  trigger,
  content,
  side,
  container,
  ...root
}: Omit<BaseTooltip.Root.Props, "children"> & {
  readonly label: string
  readonly trigger: ReactNode
  readonly content: ReactNode
  readonly side?: "top" | "bottom" | "left" | "right" | undefined
  readonly container?: BaseTooltip.Portal.Props["container"]
}) => (
  <BaseTooltip.Root {...root}>
    <Trigger tone="ghost" aria-label={label}>
      {trigger}
    </Trigger>
    <BaseTooltip.Portal container={container}>
      <Positioner side={side ?? "top"} sideOffset={6}>
        <Popup>{content}</Popup>
      </Positioner>
    </BaseTooltip.Portal>
  </BaseTooltip.Root>
)
