import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { DialogWebRecipe } from "./dialog.component.recipe.web.ts"

export const DialogReact = ({
  trigger,
  title,
  description,
  children,
  footer,
  size,
  wide,
  container,
  ...root
}: Omit<BaseDialog.Root.Props, "children"> &
  Recipe.Props<typeof DialogWebRecipe> & {
    readonly trigger: ReactNode
    readonly title: ReactNode
    readonly description?: ReactNode
    readonly children?: ReactNode
    readonly footer?: ReactNode
    readonly container?: BaseDialog.Portal.Props["container"]
  }) => {
  const classes = getRecipeClasses({ recipe: DialogWebRecipe, props: { size, wide } })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: {} })
  const close = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost", size: "1" } })
  return (
    <BaseDialog.Root {...root}>
      <BaseDialog.Trigger className={button.root}>{trigger}</BaseDialog.Trigger>
      <BaseDialog.Portal container={container}>
        <BaseDialog.Backdrop className={classes.backdrop} />
        <BaseDialog.Viewport className={classes.viewport}>
          <BaseDialog.Popup className={classes.popup}>
            <div className={classes.header}>
              <BaseDialog.Title className={classes.title}>{title}</BaseDialog.Title>
              {Match.value(description).pipe(
                Match.when(undefined, () => null),
                Match.orElse((text) => (
                  <BaseDialog.Description className={classes.description}>{text}</BaseDialog.Description>
                ))
              )}
            </div>
            <div className={classes.body}>{children}</div>
            {Match.value(footer).pipe(
              Match.when(undefined, () => null),
              Match.orElse((nodes) => <div className={classes.footer}>{nodes}</div>)
            )}
            <BaseDialog.Close className={composeClassName({ parts: [close.root, classes.close] })} aria-label="Close">
              ✕
            </BaseDialog.Close>
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
