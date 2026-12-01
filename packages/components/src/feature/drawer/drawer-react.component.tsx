import { Drawer as BaseDrawer } from "@base-ui/react/drawer"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { DrawerWebRecipe } from "./drawer.component.recipe.web.ts"

type DrawerSide = Recipe.Props<typeof DrawerWebRecipe>["side"]

const getSwipeDirection = (side: DrawerSide) =>
  Match.value(side).pipe(
    Match.when("left", () => "left" as const),
    Match.when("bottom", () => "down" as const),
    Match.orElse(() => "right" as const)
  )

const Trigger = ReactStyle.make(ButtonWebRecipe)(BaseDrawer.Trigger)
const Backdrop = ReactStyle.make(DrawerWebRecipe, { slot: "backdrop" })(BaseDrawer.Backdrop)
const Viewport = ReactStyle.make(DrawerWebRecipe, { slot: "viewport" })(BaseDrawer.Viewport)
const Popup = ReactStyle.make(DrawerWebRecipe, { slot: "popup" })(BaseDrawer.Popup)
const Handle = ReactStyle.make(DrawerWebRecipe, { slot: "handle" })("div")
const Title = ReactStyle.make(DrawerWebRecipe, { slot: "title" })(BaseDrawer.Title)
const Description = ReactStyle.make(DrawerWebRecipe, { slot: "description" })(BaseDrawer.Description)
const Content = ReactStyle.make(DrawerWebRecipe, { slot: "content" })(BaseDrawer.Content)
const Footer = ReactStyle.make(DrawerWebRecipe, { slot: "footer" })("div")
const Close = ReactStyle.make(ButtonWebRecipe)(BaseDrawer.Close)

export const DrawerReact = ({
  trigger,
  title,
  description,
  children,
  footer,
  side,
  container,
  ...root
}: Omit<BaseDrawer.Root.Props, "children"> &
  Recipe.Props<typeof DrawerWebRecipe> & {
    readonly trigger: ReactNode
    readonly title: ReactNode
    readonly description?: ReactNode
    readonly children?: ReactNode
    readonly footer?: ReactNode
    readonly container?: BaseDrawer.Portal.Props["container"]
  }) => (
  <BaseDrawer.Root swipeDirection={getSwipeDirection(side)} {...root}>
    <Trigger>{trigger}</Trigger>
    <BaseDrawer.Portal container={container}>
      <Backdrop />
      <Viewport>
        <Popup side={side}>
          <Handle side={side} aria-hidden="true" />
          <Title>{title}</Title>
          {Match.value(description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <Description>{text}</Description>)
          )}
          <Content>{children}</Content>
          <Footer>
            {footer}
            <Close>Close</Close>
          </Footer>
        </Popup>
      </Viewport>
    </BaseDrawer.Portal>
  </BaseDrawer.Root>
)
