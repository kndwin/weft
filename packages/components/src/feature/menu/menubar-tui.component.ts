import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { MenubarTuiRecipe } from "./menubar.component.recipe.tui.ts"
import { MenuPopupTui } from "./menu-tui.component.ts"

export const MenubarTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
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
  }
) => {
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
  return h.box.style({ flexDirection: "column", alignItems: "flex-start" }).children(
    h.box.style({ ...root.box, flexDirection: "row" }).children(
      ...options.menus.map(({ name }) => {
        const trigger = getTrigger(name)
        return h.box.style(trigger.box).children(h.text.style({ ...root.text, ...trigger.text }).children(name))
      })
    ),
    ...Match.value(menu).pipe(
      Match.tag("Some", ({ value }) => [
        h.box
          .style({ flexDirection: "row", paddingLeft: offset })
          .children(MenuPopupTui(h, look, { items: value.items, highlighted: options.highlighted }))
      ]),
      Match.orElse(() => [])
    )
  )
}
