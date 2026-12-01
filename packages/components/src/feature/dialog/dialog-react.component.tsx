import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import type * as Recipe from "@weft/design-system/recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/classes"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { DialogWebRecipe } from "./dialog.component.recipe.web.ts"

const Trigger = ReactStyle.make(ButtonWebRecipe)(BaseDialog.Trigger)
const Backdrop = ReactStyle.make(DialogWebRecipe, { slot: "backdrop" })(BaseDialog.Backdrop)
const Viewport = ReactStyle.make(DialogWebRecipe, { slot: "viewport" })(BaseDialog.Viewport)
const Popup = ReactStyle.make(DialogWebRecipe, { slot: "popup" })(BaseDialog.Popup)
const Header = ReactStyle.make(DialogWebRecipe, { slot: "header" })("div")
const Title = ReactStyle.make(DialogWebRecipe, { slot: "title" })(BaseDialog.Title)
const Description = ReactStyle.make(DialogWebRecipe, { slot: "description" })(BaseDialog.Description)
const Body = ReactStyle.make(DialogWebRecipe, { slot: "body" })("div")
const Footer = ReactStyle.make(DialogWebRecipe, { slot: "footer" })("div")

const getCloseClassName = () =>
  composeClassName({
    parts: [
      getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost", size: "1" } }).root,
      getRecipeClasses({ recipe: DialogWebRecipe, props: {} }).close
    ]
  })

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
  }) => (
  <BaseDialog.Root {...root}>
    <Trigger>{trigger}</Trigger>
    <BaseDialog.Portal container={container}>
      <Backdrop />
      <Viewport>
        <Popup size={size} wide={wide}>
          <Header>
            <Title>{title}</Title>
            {Match.value(description).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => <Description>{text}</Description>)
            )}
          </Header>
          <Body>{children}</Body>
          {Match.value(footer).pipe(
            Match.when(undefined, () => null),
            Match.orElse((nodes) => <Footer>{nodes}</Footer>)
          )}
          <BaseDialog.Close className={getCloseClassName()} aria-label="Close">
            ✕
          </BaseDialog.Close>
        </Popup>
      </Viewport>
    </BaseDialog.Portal>
  </BaseDialog.Root>
)
