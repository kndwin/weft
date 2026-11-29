import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { Match, Number } from "effect"
import { ProgressTuiRecipe } from "./progress.component.recipe.tui.ts"

export const ProgressTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: number | null
    readonly max?: number | undefined
    readonly valueText?: string | undefined
  }
) => {
  const max = options.max ?? 100
  const fraction = Match.value(options.value).pipe(
    Match.when(null, () => 1),
    Match.orElse((value) => Number.clamp(value / Math.max(max, 1), { minimum: 0, maximum: 1 }))
  )
  const states = { indeterminate: options.value === null, complete: fraction >= 1 && options.value !== null }
  const { root, header, label, value, track, indicator } = getTuiStyles({ recipe: ProgressTuiRecipe, ...look, states })
  const width = Match.value(root.box.width).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => options.label.length)
  )
  const filled = Math.round(fraction * width)
  const text = Match.value(options.value).pipe(
    Match.when(null, () => options.valueText ?? ""),
    Match.orElse(() => options.valueText ?? `${Math.round(fraction * 100)}%`)
  )
  return h.box.style({ ...root.box, flexDirection: "column", gap: 0 }).children(
    h.box
      .style({ ...header.box, flexDirection: "row", justifyContent: "space-between", width })
      .children(h.text.style(label.text).children(options.label), h.text.style(value.text).children(text)),
    h.box.style({ flexDirection: "row" }).children(
      ...[
        { cells: filled, text: indicator.text, fg: indicator.box.backgroundColor },
        { cells: width - filled, text: track.text, fg: track.box.backgroundColor }
      ]
        .filter((segment) => segment.cells > 0)
        .map((segment) =>
          h.text.style({ ...segment.text, fg: segment.fg ?? "transparent", flexShrink: 0, wrapMode: "none" }).children("█".repeat(segment.cells))
        )
    )
  )
}
