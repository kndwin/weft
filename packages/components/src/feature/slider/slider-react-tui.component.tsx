import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Match, Number } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { SliderTuiRecipe } from "./slider.component.recipe.tui.ts"

const cellsOf = (value: unknown, fallback: number) =>
  Match.value(value).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => fallback)
  )

export const SliderReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: number
  readonly min?: number | undefined
  readonly max?: number | undefined
  readonly valueText?: string | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
}) => {
  const { root, control, track, indicator, thumb } = getTuiStyles({
    recipe: SliderTuiRecipe,
    ...look,
    states: { disabled: options.disabled === true }
  })
  const min = options.min ?? 0
  const max = options.max ?? 100
  const width = cellsOf(root.box.width, options.label.length)
  const fraction = Number.clamp((options.value - min) / Math.max(max - min, 1), { minimum: 0, maximum: 1 })
  const filled = Math.round(fraction * (width - 1))
  const dim = root.text.attributes ?? 0
  const glyph = (fg: string | undefined, attributes: number | undefined, text: string) => (
    <TuiText style={{ fg: fg ?? "transparent", attributes: dim | (attributes ?? 0) }}>{text}</TuiText>
  )
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      <TuiBox style={{ flexDirection: "row", justifyContent: "space-between", width }}>
        <TuiText
          style={{
            ...root.text,
            attributes: Match.value(options.focused === true).pipe(
              Match.when(true, () => dim | Tui.attributeBits.bold | Tui.attributeBits.underline),
              Match.orElse(() => dim)
            )
          }}
        >
          {options.label}
        </TuiText>
        {glyph(control.text.fg, 0, options.valueText ?? String(options.value))}
      </TuiBox>
      <TuiBox style={{ flexDirection: "row" }}>
        {glyph(indicator.box.backgroundColor, 0, "━".repeat(filled))}
        {glyph(
          thumb.text.fg,
          thumb.text.attributes,
          Match.value(options.focused === true).pipe(
            Match.when(true, () => "◉"),
            Match.orElse(() => "●")
          )
        )}
        {glyph(track.box.backgroundColor, 0, "─".repeat(width - 1 - filled))}
      </TuiBox>
    </TuiBox>
  )
}
