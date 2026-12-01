import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { useRef, type ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { DialogWebRecipe } from "./dialog.component.recipe.web.ts"

export const AlertDialogReact = ({
  trigger,
  title,
  description,
  confirm,
  onConfirm,
  cancel,
  tone,
  container,
  ...root
}: Omit<BaseAlertDialog.Root.Props, "children"> & {
  readonly trigger: ReactNode
  readonly title: ReactNode
  readonly description: ReactNode
  readonly confirm: ReactNode
  readonly onConfirm: () => void
  readonly cancel?: ReactNode
  readonly tone?: "primary" | "danger" | undefined
  readonly container?: BaseAlertDialog.Portal.Props["container"]
}) => {
  const cancelRef = useRef<HTMLButtonElement>(null)
  const classes = getRecipeClasses({ recipe: DialogWebRecipe, props: { size: "1" } })
  const toned = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: tone ?? "danger" } })
  const neutral = getRecipeClasses({ recipe: ButtonWebRecipe, props: {} })
  return (
    <BaseAlertDialog.Root {...root}>
      <BaseAlertDialog.Trigger className={toned.root}>{trigger}</BaseAlertDialog.Trigger>
      <BaseAlertDialog.Portal container={container}>
        <BaseAlertDialog.Backdrop className={classes.backdrop} />
        <BaseAlertDialog.Viewport className={classes.viewport}>
          <BaseAlertDialog.Popup className={classes.popup} initialFocus={cancelRef}>
            <div className={classes.header}>
              <BaseAlertDialog.Title className={classes.title}>{title}</BaseAlertDialog.Title>
              <BaseAlertDialog.Description className={classes.description}>{description}</BaseAlertDialog.Description>
            </div>
            <div className={classes.footer}>
              <BaseAlertDialog.Close ref={cancelRef} className={neutral.root}>
                {cancel ?? "Cancel"}
              </BaseAlertDialog.Close>
              <button type="button" className={toned.root} onClick={onConfirm}>
                {confirm}
              </button>
            </div>
          </BaseAlertDialog.Popup>
        </BaseAlertDialog.Viewport>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  )
}
