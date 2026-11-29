import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { Match } from "effect"
import { SortableListTuiRecipe } from "./sortable-list.component.recipe.tui.ts"

export const SortableListTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly items: ReadonlyArray<{ readonly id: string; readonly label: string }>
    readonly moving?: string | undefined
    readonly disabled?: boolean | undefined
  }
) => {
  const disabled = options.disabled === true
  const { list } = getTuiStyles({ recipe: SortableListTuiRecipe, ...look, states: { disabled } })
  const dim = list.text.attributes ?? 0
  const row = (entry: { readonly id: string; readonly label: string }) => {
    const moving = entry.id === options.moving
    const { item, label, handle } = getTuiStyles({
      recipe: SortableListTuiRecipe,
      ...look,
      states: { disabled, focusVisible: moving }
    })
    const ink = (text: { readonly fg?: string; readonly attributes?: number }) => ({
      ...text,
      attributes: (text.attributes ?? 0) | dim
    })
    const { border: _border, borderColor: _borderColor, ...frame } = item.box
    return h.box.style({ ...frame, flexDirection: "row" }).children(
      h.text.style(ink(handle.text)).children("⠿"),
      h.box
        .style({ ...label.box, flexDirection: "row" })
        .children(h.text.style(ink({ ...list.text, ...item.text })).children(entry.label)),
      Match.value(moving).pipe(
        Match.when(true, () => h.text.style(ink(item.text)).children("↕")),
        Match.orElse(() => undefined)
      )
    )
  }
  return h.box.style({ ...list.box, flexDirection: "column" }).children(...options.items.map(row))
}
