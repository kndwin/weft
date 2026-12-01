import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match, Number } from "effect"
import { TextTui } from "../../platform/text/text-tui.component.ts"
import { VirtualListTuiRecipe } from "./virtual-list.component.recipe.tui.ts"

const format = (n: number) => n.toLocaleString("en-US")

export const VirtualListTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly count: number
    readonly offset?: number | undefined
    readonly visible?: number | undefined
    readonly item?: string | undefined
    readonly focused?: boolean | undefined
  }
) => {
  const { viewport, list, item } = getTuiStyles({
    recipe: VirtualListTuiRecipe,
    ...look,
    states: { focusVisible: options.focused === true }
  })
  const visible = Math.min(options.visible ?? 6, options.count)
  const room = Math.max(options.count - visible, 0)
  const offset = Number.clamp(options.offset ?? 0, { minimum: 0, maximum: room })
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => Math.round((offset / r) * (visible - 1)))
  )
  const name = options.item ?? "Row"
  const { height: _height, maxWidth: _maxWidth, ...frame } = viewport.box
  const { height: _itemHeight, ...row } = item.box
  return h.box.style({ flexDirection: "column", width: 34 }).children(
    h.box.style({ ...frame, flexDirection: "row" }).children(
      h.box
        .style({ flexDirection: "column", flexGrow: 1 })
        .children(
          ...Array.makeBy(visible, (index) =>
            h.box
              .style({ ...row, flexDirection: "row", justifyContent: "space-between" })
              .children(
                h.text.style(viewport.text).children(`${name} ${format(offset + index + 1)}`),
                h.text.style(list.text).children(`#${format(offset + index)}`)
              )
          )
        ),
      h.box.style({ flexDirection: "column", flexShrink: 0 }).children(
        ...Array.makeBy(visible, (index) =>
          Match.value(room > 0 && index === start).pipe(
            Match.when(true, () => h.text.style(viewport.text).children("█")),
            Match.orElse(() => h.text.style({ fg: viewport.box.borderColor ?? "" }).children("│"))
          )
        )
      )
    ),
    TextTui(h, look, {
      size: "1",
      tone: "muted",
      children: `${options.label} ${format(offset + 1)}–${format(offset + visible)} of ${format(options.count)}`
    })
  )
}
