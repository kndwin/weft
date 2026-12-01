import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ContextMenuTuiRecipe } from "./context-menu.component.recipe.tui.ts"
import { MenuPopupTui } from "./menu-tui.component.ts"

export const ContextMenuTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly open?: boolean | undefined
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
    readonly highlighted?: string | undefined
  }
) => {
  const open = options.open !== false
  const { area } = getTuiStyles({ recipe: ContextMenuTuiRecipe, ...look, states: { open } })
  return h.box.style({ flexDirection: "column", alignItems: "flex-start" }).children(
    h.box
      .style({ ...area.box, flexDirection: "row", alignItems: "center", justifyContent: "center" })
      .children(h.text.style(area.text).children(options.label)),
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.box
          .style({ flexDirection: "row", paddingLeft: area.box.paddingLeft })
          .children(MenuPopupTui(h, look, { items: options.items, highlighted: options.highlighted }))
      ]),
      Match.orElse(() => [])
    )
  )
}
