import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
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
}) => {
  const classes = getRecipeClasses({ recipe: MenuWebRecipe, props: {} })
  const area = getRecipeClasses({ recipe: ContextMenuWebRecipe, props: {} })
  return (
    <BaseContextMenu.Root {...root}>
      <BaseContextMenu.Trigger className={area.area} data-menu-context="" tabIndex={0} onKeyDown={onContextKey}>
        {children}
      </BaseContextMenu.Trigger>
      <BaseContextMenu.Portal container={container}>
        <BaseContextMenu.Positioner className={classes.positioner}>
          <BaseContextMenu.Popup className={classes.popup}>
            {items.map((entry, index) =>
              Match.value(entry).pipe(
                Match.when("separator", () => (
                  <BaseContextMenu.Separator key={`separator-${index}`} className={classes.separator} />
                )),
                Match.orElse(({ value, label, disabled, danger }) => (
                  <BaseContextMenu.Item
                    key={value}
                    className={composeClassName({
                      parts: [
                        classes.item,
                        Match.value(danger).pipe(
                          Match.when(true, () => classes.dangerItem),
                          Match.orElse(() => undefined)
                        )
                      ]
                    })}
                    disabled={disabled}
                    onClick={() => onPick?.(value)}
                  >
                    {label}
                  </BaseContextMenu.Item>
                ))
              )
            )}
          </BaseContextMenu.Popup>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  )
}
