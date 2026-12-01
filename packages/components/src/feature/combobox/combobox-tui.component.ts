import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ComboboxTuiRecipe } from "./combobox.component.recipe.tui.ts"

export const ComboboxTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly inputValue: string
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
    readonly value?: string | null | undefined
    readonly placeholder?: string | undefined
    readonly empty?: string | undefined
    readonly open?: boolean | undefined
    readonly highlighted?: string | undefined
    readonly focused?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly trigger?: boolean | undefined
  }
) => {
  const open = options.open === true
  const typed = options.inputValue !== ""
  const { root, label, group, input, button, popup, empty, indicator } = getTuiStyles({
    recipe: ComboboxTuiRecipe,
    ...look,
    states: {
      focused: options.focused === true || open,
      disabled: options.disabled === true
    }
  })
  const row = (item: { readonly value: string; readonly label: string; readonly disabled?: boolean }) => {
    const selected = item.value === options.value
    const highlighted = item.value === options.highlighted
    const { item: style } = getTuiStyles({
      recipe: ComboboxTuiRecipe,
      ...look,
      states: { highlighted, selected, disabled: item.disabled === true }
    })
    return h.box.style({ ...style.box, flexDirection: "row", justifyContent: "space-between" }).children(
      h.box.style({ flexDirection: "row" }).children(
        h.text.style(indicator.text).children(
          Match.value(highlighted).pipe(
            Match.when(true, () => "▸ "),
            Match.orElse(() => "  ")
          )
        ),
        h.text.style(style.text).children(item.label)
      ),
      h.text.style(indicator.text).children(
        Match.value(selected).pipe(
          Match.when(true, () => "✓"),
          Match.orElse(() => " ")
        )
      )
    )
  }
  const dim = (style: { readonly fg?: string; readonly attributes?: number }) => ({
    ...style,
    attributes: (style.attributes ?? 0) | (group.text.attributes ?? 0)
  })
  const action = (glyph: string) =>
    h.box
      .style({ ...button.box, flexDirection: "row", justifyContent: "center", height: 1 })
      .children(h.text.style(dim(button.text)).children(glyph))
  const field = h.box.style({ ...group.box, flexDirection: "row", alignItems: "center" }).children(
    h.box.style({ ...input.box, flexDirection: "row", height: 1 }).children(
      ...Match.value(typed).pipe(
        Match.when(true, () => [h.text.style(dim(input.text)).children(options.inputValue)]),
        Match.orElse(() => [h.text.style(dim(empty.text)).children(options.placeholder ?? "")])
      ),
      ...Match.value(options.focused === true || open).pipe(
        Match.when(true, () => [h.text.style({ fg: group.box.borderColor }).children("▏")]),
        Match.orElse(() => [])
      )
    ),
    ...Match.value(typed).pipe(
      Match.when(true, () => [action("×")]),
      Match.orElse(() => [])
    ),
    ...Match.value(options.trigger === false).pipe(
      Match.when(true, () => []),
      Match.orElse(() => [
        action(
          Match.value(open).pipe(
            Match.when(true, () => "▴"),
            Match.orElse(() => "▾")
          )
        )
      ])
    )
  )
  const list = Match.value(options.items.length).pipe(
    Match.when(0, () => [
      h.box.style(empty.box).children(h.text.style(empty.text).children(options.empty ?? "No results"))
    ]),
    Match.orElse(() => options.items.map(row))
  )
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    h.text.style(label.text).children(options.label),
    field,
    ...Match.value(open).pipe(
      Match.when(true, () => [h.box.style({ ...popup.box, flexDirection: "column" }).children(...list)]),
      Match.orElse(() => [])
    )
  )
}
