import { Menu as BaseMenu } from "@base-ui/react/menu"
import { Menubar as BaseMenubar } from "@base-ui/react/menubar"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/classes"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { MenuWebRecipe } from "./menu.component.recipe.web.ts"
import { MenubarWebRecipe } from "./menubar.component.recipe.web.ts"
import type { MenuItem } from "./menu.schema.ts"

const Root = ReactStyle.make(MenubarWebRecipe)(BaseMenubar)
const Trigger = ReactStyle.make(MenubarWebRecipe, { slot: "trigger" })(BaseMenu.Trigger)
const Positioner = ReactStyle.make(MenuWebRecipe, { slot: "positioner" })(BaseMenu.Positioner)
const Popup = ReactStyle.make(MenuWebRecipe, { slot: "popup" })(BaseMenu.Popup)
const Separator = ReactStyle.make(MenuWebRecipe, { slot: "separator" })(BaseMenu.Separator)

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
}) => (
  <Root {...root} aria-label={label}>
    {menus.map(({ name, items }) => (
      <BaseMenu.Root
        key={name}
        open={Match.value(open).pipe(
          Match.when(undefined, () => undefined),
          Match.orElse((current) => current === name)
        )}
        onOpenChange={(next) => onOpenChange?.(name, next)}
      >
        <Trigger>{name}</Trigger>
        <BaseMenu.Portal container={container}>
          <Positioner align="start" sideOffset={4}>
            <Popup>
              {items.map((entry, index) =>
                Match.value(entry).pipe(
                  Match.when("separator", () => <Separator key={`separator-${index}`} />),
                  Match.orElse(({ value, label: text, disabled, danger }) => (
                    <BaseMenu.Item
                      key={value}
                      className={getItemClassName(danger)}
                      disabled={disabled}
                      onClick={() => onPick?.(name, value)}
                    >
                      {text}
                    </BaseMenu.Item>
                  ))
                )
              )}
            </Popup>
          </Positioner>
        </BaseMenu.Portal>
      </BaseMenu.Root>
    ))}
  </Root>
)
