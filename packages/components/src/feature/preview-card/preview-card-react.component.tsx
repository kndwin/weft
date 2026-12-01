import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { PreviewCardWebRecipe } from "./preview-card.component.recipe.web.ts"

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
}) => {
  const classes = getRecipeClasses({ recipe: PreviewCardWebRecipe, props: {} })
  return (
    <BasePreviewCard.Root {...root}>
      <BasePreviewCard.Trigger className={classes.trigger} href={href}>
        {trigger}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal container={container}>
        <BasePreviewCard.Positioner className={classes.positioner} side={side ?? "bottom"} sideOffset={8}>
          <BasePreviewCard.Popup className={classes.popup}>{children}</BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  )
}
