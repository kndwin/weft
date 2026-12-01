import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/classes"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { KeyboardEvent, ReactNode } from "react"
import { ContextMenuWebRecipe } from "./context-menu.component.recipe.web.ts"
import { MenuWebRecipe } from "./menu.component.recipe.web.ts"
import type { MenuItem } from "./menu.schema.ts"

const onContextKey = (event: KeyboardEvent<HTMLDivElement>) => {
  if (!(event.shiftKey && event.key === "F10")) {
    return
  }
  event.preventDefault()
  const area = event.currentTarget.getBoundingClientRect()
  event.currentTarget.dispatchEvent(
    new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: area.left, clientY: area.bottom })
  )
}

const Trigger = ReactStyle.make(ContextMenuWebRecipe, { slot: "area" })(BaseContextMenu.Trigger)
const Positioner = ReactStyle.make(MenuWebRecipe, { slot: "positioner" })(BaseContextMenu.Positioner)
const Popup = ReactStyle.make(MenuWebRecipe, { slot: "popup" })(BaseContextMenu.Popup)
const Separator = ReactStyle.make(MenuWebRecipe, { slot: "separator" })(BaseContextMenu.Separator)

const getItemClassName = (danger: boolean | undefined) => {
  const classes = getRecipeClasses({ recipe: MenuWebRecipe, props: {} })
  return composeClassName({
    parts: [
      classes.item,
      Match.value(danger).pipe(
        Match.when(true, () => classes.dangerItem),
        Match.orElse(() => undefined)
      )
    ]
  })
}

export const ContextMenuReact = ({
  items,
  onPick,
  children,
  container,
  ...root
}: Omit<BaseContextMenu.Root.Props, "children"> & {
  readonly items: ReadonlyArray<MenuItem | "separator">
  readonly onPick?: ((value: string) => void) | undefined
  readonly children: ReactNode
  readonly container?: BaseContextMenu.Portal.Props["container"]
}) => (
  <BaseContextMenu.Root {...root}>
    <Trigger data-menu-context="" tabIndex={0} onKeyDown={onContextKey}>
      {children}
    </Trigger>
    <BaseContextMenu.Portal container={container}>
      <Positioner>
        <Popup>
          {items.map((entry, index) =>
            Match.value(entry).pipe(
              Match.when("separator", () => <Separator key={`separator-${index}`} />),
              Match.orElse(({ value, label, disabled, danger }) => (
                <BaseContextMenu.Item
                  key={value}
                  className={getItemClassName(danger)}
                  disabled={disabled}
                  onClick={() => onPick?.(value)}
                >
                  {label}
                </BaseContextMenu.Item>
              ))
            )
          )}
        </Popup>
      </Positioner>
    </BaseContextMenu.Portal>
  </BaseContextMenu.Root>
)
