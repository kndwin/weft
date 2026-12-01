import { Toast as BaseToast } from "@base-ui/react/toast"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/classes"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { ToastWebRecipe } from "./toast.component.recipe.web.ts"

type ToastManager = ReturnType<typeof BaseToast.useToastManager>

const Viewport = ReactStyle.make(ToastWebRecipe, { slot: "viewport" })(BaseToast.Viewport)
const Root = ReactStyle.make(ToastWebRecipe)(BaseToast.Root)
const Title = ReactStyle.make(ToastWebRecipe, { slot: "title" })(BaseToast.Title)
const Description = ReactStyle.make(ToastWebRecipe, { slot: "description" })(BaseToast.Description)

const ToasterBody = ({ body }: { readonly body: (toasts: ToastManager) => ReactNode }) =>
  body(BaseToast.useToastManager())

const ToastList = () => {
  const toast = getRecipeClasses({ recipe: ToastWebRecipe, props: {} })
  const close = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost", size: "1" } })
  return BaseToast.useToastManager().toasts.map((entry) => (
    <Root key={entry.id} toast={entry}>
      {Match.value(entry.title).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <Title>{text}</Title>)
      )}
      {Match.value(entry.description).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <Description>{text}</Description>)
      )}
      <BaseToast.Close className={composeClassName({ parts: [close.root, toast.close] })} aria-label="Dismiss">
        ✕
      </BaseToast.Close>
    </Root>
  ))
}

export const ToasterReact = ({
  body,
  container,
  ...provider
}: Omit<BaseToast.Provider.Props, "children"> & {
  readonly body: (toasts: ToastManager) => ReactNode
  readonly container?: BaseToast.Portal.Props["container"]
}) => (
  <BaseToast.Provider {...provider}>
    <ToasterBody body={body} />
    <BaseToast.Portal container={container}>
      <Viewport>
        <ToastList />
      </Viewport>
    </BaseToast.Portal>
  </BaseToast.Provider>
)
