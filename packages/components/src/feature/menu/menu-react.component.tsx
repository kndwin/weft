import { Menu as BaseMenu } from "@base-ui/react/menu"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { MenuWebRecipe } from "./menu.component.recipe.web.ts"
import type { MenuItem } from "./menu.schema.ts"

export const MenuReact = ({
  trigger,
  items,
  onPick,
  size,
  container,
  ...root
}: Omit<BaseMenu.Root.Props, "children"> & {
  readonly trigger: ReactNode
  readonly items: ReadonlyArray<MenuItem | "separator">
  readonly onPick?: ((value: string) => void) | undefined
  readonly size?: "1" | "2" | undefined
  readonly container?: BaseMenu.Portal.Props["container"]
}) => {
  const classes = getRecipeClasses({ recipe: MenuWebRecipe, props: {} })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: { size } })
  return (
    <BaseMenu.Root {...root}>
      <BaseMenu.Trigger className={button.root}>
        {trigger}
        {" ▾"}
      </BaseMenu.Trigger>
      <BaseMenu.Portal container={container}>
        <BaseMenu.Positioner className={classes.positioner} align="start" sideOffset={4}>
          <BaseMenu.Popup className={classes.popup}>
            {items.map((entry, index) =>
              Match.value(entry).pipe(
                Match.when("separator", () => (
                  <BaseMenu.Separator key={`separator-${index}`} className={classes.separator} />
                )),
                Match.orElse(({ value, label, disabled, danger }) => (
                  <BaseMenu.Item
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
                  </BaseMenu.Item>
                ))
              )
            )}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  )
}
