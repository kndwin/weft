import { Toast as BaseToast } from "@base-ui/react/toast"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { ToastWebRecipe } from "./toast.component.recipe.web.ts"

type ToastManager = ReturnType<typeof BaseToast.useToastManager>

const ToasterBody = ({ body }: { readonly body: (toasts: ToastManager) => ReactNode }) =>
  body(BaseToast.useToastManager())

const ToastList = () => {
  const classes = getRecipeClasses({ recipe: ToastWebRecipe, props: {} })
  const close = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost", size: "1" } })
  return BaseToast.useToastManager().toasts.map((toast) => (
    <BaseToast.Root key={toast.id} toast={toast} className={classes.root}>
      {Match.value(toast.title).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <BaseToast.Title className={classes.title}>{text}</BaseToast.Title>)
      )}
      {Match.value(toast.description).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <BaseToast.Description className={classes.description}>{text}</BaseToast.Description>)
      )}
      <BaseToast.Close className={composeClassName({ parts: [close.root, classes.close] })} aria-label="Dismiss">
        ✕
      </BaseToast.Close>
    </BaseToast.Root>
  ))
}

export const ToasterReact = ({
  body,
  container,
  ...provider
}: Omit<BaseToast.Provider.Props, "children"> & {
  readonly body: (toasts: ToastManager) => ReactNode
  readonly container?: BaseToast.Portal.Props["container"]
}) => {
  const classes = getRecipeClasses({ recipe: ToastWebRecipe, props: {} })
  return (
    <BaseToast.Provider {...provider}>
      <ToasterBody body={body} />
      <BaseToast.Portal container={container}>
        <BaseToast.Viewport className={classes.viewport}>
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}
