import { Menu as BaseMenu } from "@base-ui/react/menu"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/classes"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { MenuWebRecipe } from "./menu.component.recipe.web.ts"
import type { MenuItem } from "./menu.schema.ts"

const Trigger = ReactStyle.make(ButtonWebRecipe)(BaseMenu.Trigger)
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
}) => (
  <BaseMenu.Root {...root}>
    <Trigger size={size}>
      {trigger}
      {" ▾"}
    </Trigger>
    <BaseMenu.Portal container={container}>
      <Positioner align="start" sideOffset={4}>
        <Popup>
          {items.map((entry, index) =>
            Match.value(entry).pipe(
              Match.when("separator", () => <Separator key={`separator-${index}`} />),
              Match.orElse(({ value, label, disabled, danger }) => (
                <BaseMenu.Item
                  key={value}
                  className={getItemClassName(danger)}
                  disabled={disabled}
                  onClick={() => onPick?.(value)}
                >
                  {label}
                </BaseMenu.Item>
              ))
            )
          )}
        </Popup>
      </Positioner>
    </BaseMenu.Portal>
  </BaseMenu.Root>
)
