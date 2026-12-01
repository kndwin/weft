import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match, Number } from "effect"
import { SliderNativeRecipe } from "./slider.component.recipe.native.ts"

export const SliderNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: number
    readonly min?: number | undefined
    readonly max?: number | undefined
    readonly valueText?: string | undefined
    readonly disabled?: boolean | undefined
  }
) => {
  const { root, control, track, indicator, thumb } = getNativeStyles({
    recipe: SliderNativeRecipe,
    ...look,
    states: { disabled: options.disabled === true }
  })
  const min = options.min ?? 0
  const max = options.max ?? 100
  const fraction = Number.clamp((options.value - min) / Math.max(max - min, 1), { minimum: 0, maximum: 1 })
  const percent = `${fraction * 100}%`
  const half = Match.value(thumb.view["width"]).pipe(
    Match.when(Match.number, (n) => -n / 2),
    Match.orElse(() => 0)
  )
  return h.view
    .attr("role", "slider")
    .attr("accessibilityLabel", options.label)
    .prop("accessibilityValue", { min, max, now: options.value })
    .prop("accessibilityState", { disabled: options.disabled === true })
    .style(root.view as UiNative.ViewStyle)
    .children(
      h.view.style({ flexDirection: "row", justifyContent: "space-between" }).children(
        h.text.style(root.text as UiNative.TextStyle).children(options.label),
        h.text
          .style({
            ...(root.text as UiNative.TextStyle),
            ...(control.text as UiNative.TextStyle),
            fontVariant: ["tabular-nums"]
          })
          .children(options.valueText ?? String(options.value))
      ),
      h.view.style({ ...(control.view as UiNative.ViewStyle), flexDirection: "row" }).children(
        h.view.style(track.view as UiNative.ViewStyle).children(
          h.view.style({ ...(indicator.view as UiNative.ViewStyle), width: percent } as UiNative.ViewStyle),
          h.view.style({
            ...(thumb.view as UiNative.ViewStyle),
            left: percent,
            top: "50%",
            marginLeft: half,
            marginTop: half
          } as UiNative.ViewStyle)
        )
      )
    )
}
