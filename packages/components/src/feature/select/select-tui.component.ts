import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match, Option } from "effect"
import { TextTui } from "../../platform/text/text-tui.component.ts"
import { SelectTuiRecipe } from "./select.component.recipe.tui.ts"

export const SelectTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof SelectTuiRecipe> & {
    readonly value: string | null
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
    readonly label?: string | undefined
    readonly placeholder?: string | undefined
    readonly open?: boolean | undefined
    readonly highlighted?: string | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: boolean | undefined
  }
) => {
  const open = options.open === true
  const picked = Array.findFirst(options.items, (item) => item.value === options.value)
  const { root, trigger, icon, popup, indicator } = getTuiStyles({
    recipe: SelectTuiRecipe,
    ...look,
    props: options,
    states: {
      open,
      placeholder: Option.isNone(picked),
      disabled: options.disabled === true,
      focusVisible: options.focused === true
    }
  })
  const row = (item: { readonly value: string; readonly label: string; readonly disabled?: boolean }) => {
    const selected = item.value === options.value
    const highlighted = item.value === options.highlighted
    const { item: style } = getTuiStyles({
      recipe: SelectTuiRecipe,
      ...look,
      props: options,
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
  const field = h.box.style({ ...trigger.box, flexDirection: "row", justifyContent: "space-between" }).children(
    h.text.style(trigger.text).children(
      Option.match(picked, {
        onNone: () => options.placeholder ?? "",
        onSome: (item) => item.label
      })
    ),
    h.text.style(icon.text).children(
      Match.value(open).pipe(
        Match.when(true, () => "▴"),
        Match.orElse(() => "▾")
      )
    )
  )
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    ...Match.value(options.label).pipe(
      Match.when(undefined, () => []),
      Match.orElse((text) => [TextTui(h, look, { weight: "semibold", children: text })])
    ),
    field,
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.box.style({ ...popup.box, flexDirection: "column" }).children(...options.items.map(row))
      ]),
      Match.orElse(() => [])
    )
  )
}
