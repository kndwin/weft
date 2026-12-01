import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match, Number } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ProgressTuiRecipe } from "./progress.component.recipe.tui.ts"

export const ProgressReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: number | null
  readonly max?: number | undefined
  readonly valueText?: string | undefined
}) => {
  const max = options.max ?? 100
  const fraction = Match.value(options.value).pipe(
    Match.when(null, () => 1),
    Match.orElse((value) => Number.clamp(value / Math.max(max, 1), { minimum: 0, maximum: 1 }))
  )
  const states = { indeterminate: options.value === null, complete: fraction >= 1 && options.value !== null }
  const { root, header, label, value, track, indicator } = getTuiStyles({ recipe: ProgressTuiRecipe, ...look, states })
  const text = Match.value(options.value).pipe(
    Match.when(null, () => options.valueText ?? ""),
    Match.orElse(() => options.valueText ?? `${Math.round(fraction * 100)}%`)
  )
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column", gap: 0 }}>
      <TuiBox style={{ ...header.box, flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
        <TuiText style={label.text}>{options.label}</TuiText>
        <TuiText style={value.text}>{text}</TuiText>
      </TuiBox>
      <TuiBox
        style={{
          flexDirection: "row",
          width: "100%",
          height: 1,
          backgroundColor: track.box.backgroundColor ?? "transparent"
        }}
      >
        <TuiBox
          style={{
            width: `${Math.round(fraction * 1000) / 10}%`,
            height: 1,
            backgroundColor: indicator.box.backgroundColor ?? "transparent"
          }}
        />
      </TuiBox>
    </TuiBox>
  )
}
