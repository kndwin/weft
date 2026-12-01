import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { RadioGroupTuiRecipe } from "./radio-group.component.recipe.tui.ts"

export const RadioGroupTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string | null
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
    readonly orientation?: "horizontal" | "vertical" | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: string | undefined
  }
) => {
  const props = { orientation: options.orientation ?? "vertical" }
  const { root } = getTuiStyles({
    recipe: RadioGroupTuiRecipe,
    ...look,
    props,
    states: { disabled: options.disabled === true }
  })
  return h.box.style(root.box).children(
    ...options.items.map((entry) => {
      const checked = options.value === entry.value
      const { item, radio } = getTuiStyles({
        recipe: RadioGroupTuiRecipe,
        ...look,
        props,
        states: {
          checked,
          disabled: options.disabled === true || entry.disabled === true,
          focusVisible: options.focused === entry.value
        }
      })
      return h.box.style({ ...item.box, flexDirection: "row", alignItems: "flex-start" }).children(
        h.text.style({ ...radio.text, flexShrink: 0, wrapMode: "none" }).children(
          Match.value(checked).pipe(
            Match.when(true, () => "(●)"),
            Match.orElse(() => "( )")
          )
        ),
        h.text
          .style({
            ...root.text,
            ...item.text,
            flexShrink: 1,
            attributes: (item.text.attributes ?? 0) | (radio.text.attributes ?? 0)
          })
          .children(entry.label)
      )
    })
  )
}
