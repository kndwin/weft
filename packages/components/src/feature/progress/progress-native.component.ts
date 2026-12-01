import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match, Number } from "effect"
import { ProgressNativeRecipe } from "./progress.component.recipe.native.ts"

export const ProgressNative = <Msg>(
  h: UiNative.H<Msg>,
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
  const { root, header, label, value, track, indicator } = getNativeStyles({
    recipe: ProgressNativeRecipe,
    ...look,
    states
  })
  const width = Match.value(options.value).pipe(
    Match.when(null, () => ({})),
    Match.orElse(() => ({ width: `${fraction * 100}%` }))
  )
  const text = Match.value(options.value).pipe(
    Match.when(null, () => options.valueText ?? ""),
    Match.orElse(() => options.valueText ?? `${Math.round(fraction * 100)}%`)
  )
  return h.view
    .attr("role", "progressbar")
    .attr("accessibilityLabel", options.label)
    .prop("accessibilityValue", { min: 0, max, now: options.value ?? undefined, text })
    .prop("accessibilityState", { busy: options.value === null })
    .style(root.view as UiNative.ViewStyle)
    .children(
      h.view
        .style({ ...(header.view as UiNative.ViewStyle), flexDirection: "row", justifyContent: "space-between" })
        .children(
          h.text
            .style({ ...(header.text as UiNative.TextStyle), ...(label.text as UiNative.TextStyle) })
            .children(options.label),
          h.text
            .style({
              ...(header.text as UiNative.TextStyle),
              ...(value.text as UiNative.TextStyle),
              fontVariant: ["tabular-nums"]
            })
            .children(text)
        ),
      h.view
        .style(track.view as UiNative.ViewStyle)
        .children(h.view.style({ ...(indicator.view as UiNative.ViewStyle), ...width } as UiNative.ViewStyle))
    )
}
