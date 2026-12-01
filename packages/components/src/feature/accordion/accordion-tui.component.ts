import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { AccordionTuiRecipe } from "./accordion.component.recipe.tui.ts"

export const AccordionTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly title: string
      readonly content: string
      readonly disabled?: boolean | undefined
    }>
    readonly value: ReadonlyArray<string>
    readonly focused?: string | undefined
  }
) => {
  const { root } = getTuiStyles({ recipe: AccordionTuiRecipe, ...look })
  const width = Match.value(root.box.maxWidth).pipe(
    Match.when(Match.number, (max) => max),
    Match.orElse(() => 48)
  )
  const rule = h.text
    .style({ fg: root.box.borderColor, wrapMode: "none" })
    .children("─".repeat(width - 2 - (root.box.paddingLeft ?? 0) - (root.box.paddingRight ?? 0)))
  return h.box.style(root.box).children(
    ...options.items.flatMap((entry, index) => {
      const open = options.value.includes(entry.value)
      const { item, header, trigger, icon, panel, content } = getTuiStyles({
        recipe: AccordionTuiRecipe,
        ...look,
        states: {
          open,
          disabled: entry.disabled === true,
          focusVisible: options.focused === entry.value
        }
      })
      return [
        ...Match.value(index).pipe(
          Match.when(0, () => []),
          Match.orElse(() => [rule])
        ),
        h.box.style(item.box).children(
          h.box.style(header.box).children(
            h.box.style({ ...trigger.box, flexDirection: "row" }).children(
              h.text.style(icon.text).children(
                Match.value(open).pipe(
                  Match.when(true, () => "▾"),
                  Match.orElse(() => "▸")
                )
              ),
              h.text.style(trigger.text).children(entry.title)
            )
          ),
          ...Match.value(open).pipe(
            Match.when(true, () => [
              h.box
                .style(panel.box)
                .children(h.box.style(content.box).children(h.text.style(content.text).children(entry.content)))
            ]),
            Match.orElse(() => [])
          )
        )
      ]
    })
  )
}
