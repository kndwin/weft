import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match, Number } from "effect"
import * as RN from "react-native"
import { SliderNativeRecipe } from "./slider.component.recipe.native.ts"

export const SliderReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: number
  readonly min?: number | undefined
  readonly max?: number | undefined
  readonly valueText?: string | undefined
  readonly disabled?: boolean | undefined
}) => {
  const { root, control, track, indicator, thumb } = getNativeStyles({
    recipe: SliderNativeRecipe,
    ...props.look,
    states: { disabled: props.disabled === true }
  })
  const min = props.min ?? 0
  const max = props.max ?? 100
  const fraction = Number.clamp((props.value - min) / Math.max(max - min, 1), { minimum: 0, maximum: 1 })
  const percent = `${fraction * 100}%`
  const half = Match.value(thumb.view["width"]).pipe(
    Match.when(Match.number, (n) => -n / 2),
    Match.orElse(() => 0)
  )
  return (
    <RN.View
      role="slider"
      accessibilityLabel={props.label}
      accessibilityValue={{ min, max, now: props.value }}
      accessibilityState={{ disabled: props.disabled === true }}
      style={root.view as RN.ViewStyle}
    >
      <RN.View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <RN.Text style={root.text as RN.TextStyle}>{props.label}</RN.Text>
        <RN.Text
          style={{ ...(root.text as RN.TextStyle), ...(control.text as RN.TextStyle), fontVariant: ["tabular-nums"] }}
        >
          {props.valueText ?? String(props.value)}
        </RN.Text>
      </RN.View>
      <RN.View style={{ ...(control.view as RN.ViewStyle), flexDirection: "row" }}>
        <RN.View style={track.view as RN.ViewStyle}>
          <RN.View style={{ ...(indicator.view as RN.ViewStyle), width: percent } as RN.ViewStyle} />
          <RN.View
            style={
              {
                ...(thumb.view as RN.ViewStyle),
                left: percent,
                top: "50%",
                marginLeft: half,
                marginTop: half
              } as RN.ViewStyle
            }
          />
        </RN.View>
      </RN.View>
    </RN.View>
  )
}
