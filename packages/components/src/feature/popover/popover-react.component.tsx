import { Popover as BasePopover } from "@base-ui/react/popover"
import type * as Recipe from "@weft/design-system/Recipe"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import type { ToneSchema } from "../../platform/scale/scales.schema.ts"
import { PopoverWebRecipe } from "./popover.component.recipe.web.ts"

export const PopoverReact = ({
  trigger,
  tone,
  size,
  title,
  description,
  children,
  side,
  wide,
  flush,
  container,
  ...root
}: Omit<BasePopover.Root.Props, "children"> &
  Recipe.Props<typeof PopoverWebRecipe> & {
    readonly trigger: ReactNode
    readonly tone?: typeof ToneSchema.Type | undefined
    readonly size?: "1" | "2" | undefined
    readonly title?: ReactNode
    readonly description?: ReactNode
    readonly children?: ReactNode
    readonly side?: "top" | "bottom" | "left" | "right" | undefined
    readonly container?: BasePopover.Portal.Props["container"]
  }) => {
  const classes = getRecipeClasses({ recipe: PopoverWebRecipe, props: { wide, flush } })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone, size } })
  return (
    <BasePopover.Root {...root}>
      <BasePopover.Trigger className={button.root}>{trigger}</BasePopover.Trigger>
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner className={classes.positioner} side={side ?? "bottom"} sideOffset={8}>
          <BasePopover.Popup className={classes.popup}>
            {Match.value(title).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => <BasePopover.Title className={classes.title}>{text}</BasePopover.Title>)
            )}
            {Match.value(description).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => (
                <BasePopover.Description className={classes.description}>{text}</BasePopover.Description>
              ))
            )}
            <div className={classes.body}>{children}</div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}
