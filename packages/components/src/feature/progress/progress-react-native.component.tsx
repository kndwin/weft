import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match, Number } from "effect"
import * as RN from "react-native"
import { ProgressNativeRecipe } from "./progress.component.recipe.native.ts"

export const ProgressReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: number | null
  readonly max?: number | undefined
  readonly valueText?: string | undefined
}) => {
  const max = props.max ?? 100
  const fraction = Match.value(props.value).pipe(
    Match.when(null, () => 1),
    Match.orElse((value) => Number.clamp(value / Math.max(max, 1), { minimum: 0, maximum: 1 }))
  )
  const states = { indeterminate: props.value === null, complete: fraction >= 1 && props.value !== null }
  const { root, header, label, value, track, indicator } = getNativeStyles({
    recipe: ProgressNativeRecipe,
    ...props.look,
    states
  })
  const width = Match.value(props.value).pipe(
    Match.when(null, () => ({})),
    Match.orElse(() => ({ width: `${fraction * 100}%` }))
  )
  const text = Match.value(props.value).pipe(
    Match.when(null, () => props.valueText ?? ""),
    Match.orElse(() => props.valueText ?? `${Math.round(fraction * 100)}%`)
  )
  return (
    <RN.View
      role="progressbar"
      accessibilityLabel={props.label}
      accessibilityValue={{
        min: 0,
        max,
        ...Match.value(props.value).pipe(
          Match.when(null, () => ({})),
          Match.orElse((now) => ({ now }))
        ),
        text
      }}
      accessibilityState={{ busy: props.value === null }}
      style={root.view as RN.ViewStyle}
    >
      <RN.View style={{ ...(header.view as RN.ViewStyle), flexDirection: "row", justifyContent: "space-between" }}>
        <RN.Text style={{ ...(header.text as RN.TextStyle), ...(label.text as RN.TextStyle) }}>{props.label}</RN.Text>
        <RN.Text
          style={{ ...(header.text as RN.TextStyle), ...(value.text as RN.TextStyle), fontVariant: ["tabular-nums"] }}
        >
          {text}
        </RN.Text>
      </RN.View>
      <RN.View style={track.view as RN.ViewStyle}>
        <RN.View style={{ ...(indicator.view as RN.ViewStyle), ...width } as RN.ViewStyle} />
      </RN.View>
    </RN.View>
  )
}
