import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { useRef, type ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { DialogWebRecipe } from "./dialog.component.recipe.web.ts"

const Trigger = ReactStyle.make(ButtonWebRecipe)(BaseAlertDialog.Trigger)
const Backdrop = ReactStyle.make(DialogWebRecipe, { slot: "backdrop" })(BaseAlertDialog.Backdrop)
const Viewport = ReactStyle.make(DialogWebRecipe, { slot: "viewport" })(BaseAlertDialog.Viewport)
const Popup = ReactStyle.make(DialogWebRecipe, { slot: "popup" })(BaseAlertDialog.Popup)
const Header = ReactStyle.make(DialogWebRecipe, { slot: "header" })("div")
const Title = ReactStyle.make(DialogWebRecipe, { slot: "title" })(BaseAlertDialog.Title)
const Description = ReactStyle.make(DialogWebRecipe, { slot: "description" })(BaseAlertDialog.Description)
const Footer = ReactStyle.make(DialogWebRecipe, { slot: "footer" })("div")
const Cancel = ReactStyle.make(ButtonWebRecipe)(BaseAlertDialog.Close)
const Confirm = ReactStyle.make(ButtonWebRecipe)("button")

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
  return (
    <BaseAlertDialog.Root {...root}>
      <Trigger tone={tone ?? "danger"}>{trigger}</Trigger>
      <BaseAlertDialog.Portal container={container}>
        <Backdrop />
        <Viewport>
          <Popup size="1" initialFocus={cancelRef}>
            <Header>
              <Title>{title}</Title>
              <Description>{description}</Description>
            </Header>
            <Footer>
              <Cancel ref={cancelRef}>{cancel ?? "Cancel"}</Cancel>
              <Confirm type="button" tone={tone ?? "danger"} onClick={onConfirm}>
                {confirm}
              </Confirm>
            </Footer>
          </Popup>
        </Viewport>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  )
}
