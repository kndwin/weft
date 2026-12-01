import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { MenubarTuiRecipe } from "./menubar.component.recipe.tui.ts"
import { MenuPopupReactTui } from "./menu-react-tui.component.tsx"

export const MenubarReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly menus: ReadonlyArray<{
    readonly name: string
    readonly items: ReadonlyArray<
      | {
          readonly value: string
          readonly label: string
          readonly shortcut?: string | undefined
          readonly disabled?: boolean | undefined
          readonly danger?: boolean | undefined
        }
      | "separator"
    >
  }>
  readonly open?: string | null | undefined
  readonly highlighted?: string | undefined
  readonly focused?: string | undefined
}) => {
  const { root } = getTuiStyles({ recipe: MenubarTuiRecipe, ...look })
  const getTrigger = (name: string) =>
    getTuiStyles({
      recipe: MenubarTuiRecipe,
      ...look,
      states: { open: options.open === name, focusVisible: options.focused === name }
    }).trigger
  const index = Array.findFirstIndex(options.menus, ({ name }) => name === options.open)
  const before = Match.value(index).pipe(
    Match.tag("Some", ({ value }) => options.menus.slice(0, value)),
    Match.orElse(() => [])
  )
  const offset = Array.reduce(
    before,
    1 + (root.box.paddingLeft ?? 0),
    (sum, { name }) =>
      sum +
      name.length +
      (getTrigger(name).box.paddingLeft ?? 0) +
      (getTrigger(name).box.paddingRight ?? 0) +
      (root.box.gap ?? 0)
  )
  const menu = Array.findFirst(options.menus, ({ name }) => name === options.open)
  return (
    <TuiBox style={{ flexDirection: "column", alignItems: "flex-start" }}>
      <TuiBox style={{ ...root.box, flexDirection: "row" }}>
        {options.menus.map(({ name }) => {
          const trigger = getTrigger(name)
          return (
            <TuiBox key={name} style={trigger.box}>
              <TuiText style={{ ...root.text, ...trigger.text }}>{name}</TuiText>
            </TuiBox>
          )
        })}
      </TuiBox>
      {Match.value(menu).pipe(
        Match.tag("Some", ({ value }) => (
          <TuiBox style={{ flexDirection: "row", paddingLeft: offset }}>
            <MenuPopupReactTui look={look} items={value.items} highlighted={options.highlighted} />
          </TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
