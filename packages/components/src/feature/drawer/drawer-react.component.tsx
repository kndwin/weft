import { Drawer as BaseDrawer } from "@base-ui/react/drawer"
import type * as Recipe from "@weft/design-system/Recipe"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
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
  }) => {
  const classes = getRecipeClasses({ recipe: DrawerWebRecipe, props: { side } })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: {} })
  return (
    <BaseDrawer.Root swipeDirection={getSwipeDirection(side)} {...root}>
      <BaseDrawer.Trigger className={button.root}>{trigger}</BaseDrawer.Trigger>
      <BaseDrawer.Portal container={container}>
        <BaseDrawer.Backdrop className={classes.backdrop} />
        <BaseDrawer.Viewport className={classes.viewport}>
          <BaseDrawer.Popup className={classes.popup}>
            <div className={classes.handle} aria-hidden="true" />
            <BaseDrawer.Title className={classes.title}>{title}</BaseDrawer.Title>
            {Match.value(description).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => (
                <BaseDrawer.Description className={classes.description}>{text}</BaseDrawer.Description>
              ))
            )}
            <BaseDrawer.Content className={classes.content}>{children}</BaseDrawer.Content>
            <div className={classes.footer}>
              {footer}
              <BaseDrawer.Close className={button.root}>Close</BaseDrawer.Close>
            </div>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  )
}
