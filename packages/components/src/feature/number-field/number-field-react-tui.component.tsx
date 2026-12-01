import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { NumberFieldTuiRecipe } from "./number-field.component.recipe.tui.ts"

export const NumberFieldReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: number | null
  readonly min?: number | undefined
  readonly max?: number | undefined
  readonly disabled?: boolean | undefined
  readonly invalid?: boolean | undefined
  readonly focused?: "input" | "decrement" | "increment" | undefined
}) => {
  const disabled = options.disabled === true
  const value = options.value ?? 0
  const { root, label, group, input } = getTuiStyles({
    recipe: NumberFieldTuiRecipe,
    ...look,
    states: { disabled, focused: options.focused === "input", invalid: options.invalid === true }
  })
  const dim = root.text.attributes ?? 0
  const step = (glyph: string, blocked: boolean, focused: boolean) => {
    const { step: style } = getTuiStyles({
      recipe: NumberFieldTuiRecipe,
      ...look,
      states: { disabled: disabled || blocked, focusVisible: focused }
    })
    const left = style.box.paddingLeft ?? 0
    const right = style.box.paddingRight ?? 0
    const width = glyph.length + left + right
    const edge = { fg: style.box.backgroundColor ?? "transparent", attributes: style.text.attributes ?? 0 }
    return (
      <TuiBox style={{ flexDirection: "column", flexShrink: 0 }}>
        <TuiText style={edge}>{Tui.HalfBlock.top.repeat(width)}</TuiText>
        <TuiBox
          style={{
            backgroundColor: style.box.backgroundColor ?? "transparent",
            paddingLeft: left,
            paddingRight: right
          }}
        >
          <TuiText style={{ ...style.text, attributes: (style.text.attributes ?? 0) | dim }}>{glyph}</TuiText>
        </TuiBox>
        <TuiText style={edge}>{Tui.HalfBlock.bottom.repeat(width)}</TuiText>
      </TuiBox>
    )
  }
  const { height: _height, ...frame } = group.box
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column", gap: 0 }}>
      <TuiText style={{ ...label.text, attributes: (label.text.attributes ?? 0) | dim }}>{options.label}</TuiText>
      <TuiBox style={{ flexDirection: "row", alignItems: "center", gap: 1 }}>
        {step("−", options.min !== undefined && value <= options.min, options.focused === "decrement")}
        <TuiBox style={{ ...frame, flexDirection: "row", justifyContent: "center", flexGrow: 1 }}>
          <TuiText style={{ ...input.text, attributes: (input.text.attributes ?? 0) | dim }}>
            {Match.value(options.value).pipe(
              Match.when(null, () => "–"),
              Match.orElse((n) => String(n))
            )}
          </TuiText>
          {Match.value(options.focused === "input").pipe(
            Match.when(true, () => <TuiText style={{ fg: group.box.borderColor ?? "" }}>▏</TuiText>),
            Match.orElse(() => null)
          )}
        </TuiBox>
        {step("+", options.max !== undefined && value >= options.max, options.focused === "increment")}
      </TuiBox>
    </TuiBox>
  )
}
