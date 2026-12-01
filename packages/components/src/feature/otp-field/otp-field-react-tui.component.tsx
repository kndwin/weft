import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import { OtpFieldTuiRecipe } from "./otp-field.component.recipe.tui.ts"

export const OtpFieldReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: string
  readonly length?: number | undefined
  readonly focused?: number | undefined
  readonly invalid?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly hint?: string | undefined
}) => {
  const disabled = options.disabled === true
  const { root } = getTuiStyles({ recipe: OtpFieldTuiRecipe, ...look, states: { disabled } })
  const dim = root.text.attributes ?? 0
  const slot = (index: number) => {
    const char = options.value.charAt(index)
    const focused = options.focused === index
    const { slot: style } = getTuiStyles({
      recipe: OtpFieldTuiRecipe,
      ...look,
      states: { filled: char !== "", invalid: options.invalid === true, focusVisible: focused, disabled }
    })
    const { width: _width, height: _height, ...frame } = style.box
    return (
      <TuiBox key={index} style={{ ...frame, flexDirection: "row" }}>
        {Match.value(char).pipe(
          Match.when("", () =>
            Match.value(focused).pipe(
              Match.when(true, () => <TuiText style={{ fg: style.box.borderColor ?? "", attributes: dim }}>▁</TuiText>),
              Match.orElse(() => <TuiText style={{ fg: root.text.fg ?? "", attributes: dim }}> </TuiText>)
            )
          ),
          Match.orElse((text) => (
            <TuiText style={{ ...style.text, attributes: (style.text.attributes ?? 0) | dim }}>{text}</TuiText>
          ))
        )}
      </TuiBox>
    )
  }
  return (
    <TuiBox style={{ flexDirection: "column" }}>
      <TextReactTui look={look} size="2" weight="medium">
        {options.label}
      </TextReactTui>
      <TuiBox style={{ ...root.box, flexDirection: "row", gap: 0 }}>{Array.makeBy(options.length ?? 6, slot)}</TuiBox>
      {Match.value(options.hint).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => (
          <TextReactTui look={look} size="2" tone="muted">
            {text}
          </TextReactTui>
        ))
      )}
    </TuiBox>
  )
}
