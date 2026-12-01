import { Menu as BaseMenu } from "@base-ui/react/menu"
import { Menubar as BaseMenubar } from "@base-ui/react/menubar"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { MenuWebRecipe } from "./menu.component.recipe.web.ts"
import { MenubarWebRecipe } from "./menubar.component.recipe.web.ts"
import type { MenuItem } from "./menu.schema.ts"

export const MenubarReact = ({
  label,
  menus,
  open,
  onOpenChange,
  onPick,
  container,
  ...root
}: Omit<BaseMenubar.Props, "className" | "render" | "children"> & {
  readonly label: string
  readonly menus: ReadonlyArray<{ readonly name: string; readonly items: ReadonlyArray<MenuItem | "separator"> }>
  readonly open?: string | null | undefined
  readonly onOpenChange?: ((menu: string, open: boolean) => void) | undefined
  readonly onPick?: ((menu: string, value: string) => void) | undefined
  readonly container?: BaseMenu.Portal.Props["container"]
}) => {
  const classes = getRecipeClasses({ recipe: MenuWebRecipe, props: {} })
  const bar = getRecipeClasses({ recipe: MenubarWebRecipe, props: {} })
  return (
    <BaseMenubar {...root} className={bar.root} aria-label={label}>
      {menus.map(({ name, items }) => (
        <BaseMenu.Root
          key={name}
          open={Match.value(open).pipe(
            Match.when(undefined, () => undefined),
            Match.orElse((current) => current === name)
          )}
          onOpenChange={(next) => onOpenChange?.(name, next)}
        >
          <BaseMenu.Trigger className={bar.trigger}>{name}</BaseMenu.Trigger>
          <BaseMenu.Portal container={container}>
            <BaseMenu.Positioner className={classes.positioner} align="start" sideOffset={4}>
              <BaseMenu.Popup className={classes.popup}>
                {items.map((entry, index) =>
                  Match.value(entry).pipe(
                    Match.when("separator", () => (
                      <BaseMenu.Separator key={`separator-${index}`} className={classes.separator} />
                    )),
                    Match.orElse(({ value, label: text, disabled, danger }) => (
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
                        onClick={() => onPick?.(name, value)}
                      >
                        {text}
                      </BaseMenu.Item>
                    ))
                  )
                )}
              </BaseMenu.Popup>
            </BaseMenu.Positioner>
          </BaseMenu.Portal>
        </BaseMenu.Root>
      ))}
    </BaseMenubar>
  )
}
