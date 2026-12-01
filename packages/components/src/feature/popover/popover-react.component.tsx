import { Popover as BasePopover } from "@base-ui/react/popover"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import type { ToneSchema } from "../../platform/scale/scales.schema.ts"
import { PopoverWebRecipe } from "./popover.component.recipe.web.ts"

const Trigger = ReactStyle.make(ButtonWebRecipe)(BasePopover.Trigger)
const Positioner = ReactStyle.make(PopoverWebRecipe, { slot: "positioner" })(BasePopover.Positioner)
const Popup = ReactStyle.make(PopoverWebRecipe, { slot: "popup" })(BasePopover.Popup)
const Title = ReactStyle.make(PopoverWebRecipe, { slot: "title" })(BasePopover.Title)
const Description = ReactStyle.make(PopoverWebRecipe, { slot: "description" })(BasePopover.Description)
const Body = ReactStyle.make(PopoverWebRecipe, { slot: "body" })("div")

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
  }) => (
  <BasePopover.Root {...root}>
    <Trigger tone={tone} size={size}>
      {trigger}
    </Trigger>
    <BasePopover.Portal container={container}>
      <Positioner side={side ?? "bottom"} sideOffset={8}>
        <Popup wide={wide} flush={flush}>
          {Match.value(title).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <Title>{text}</Title>)
          )}
          {Match.value(description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <Description>{text}</Description>)
          )}
          <Body>{children}</Body>
        </Popup>
      </Positioner>
    </BasePopover.Portal>
  </BasePopover.Root>
)
