import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { TooltipWebRecipe } from "./tooltip.component.recipe.web.ts"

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
}) => {
  const classes = getRecipeClasses({ recipe: TooltipWebRecipe, props: {} })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost" } })
  return (
    <BaseTooltip.Root {...root}>
      <BaseTooltip.Trigger className={button.root} aria-label={label}>
        {trigger}
      </BaseTooltip.Trigger>
      <BaseTooltip.Portal container={container}>
        <BaseTooltip.Positioner className={classes.positioner} side={side ?? "top"} sideOffset={6}>
          <BaseTooltip.Popup className={classes.popup}>{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}
