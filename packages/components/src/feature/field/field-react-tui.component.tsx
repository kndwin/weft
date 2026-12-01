import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { FieldTuiRecipe } from "./field.component.recipe.tui.ts"
import { InputTuiRecipe } from "./input.component.recipe.tui.ts"

export const FieldReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly value: string
  readonly label?: string | undefined
  readonly placeholder?: string | undefined
  readonly description?: string | undefined
  readonly error?: string | undefined
  readonly invalid?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
  readonly type?: string | undefined
  readonly size?: "1" | "2" | undefined
}) => {
  const invalid = options.invalid === true
  const disabled = options.disabled === true
  const focused = options.focused === true
  const { root, label, description, error } = getTuiStyles({
    recipe: FieldTuiRecipe,
    ...look,
    states: { disabled, invalid }
  })
  const input = getTuiStyles({
    recipe: InputTuiRecipe,
    ...look,
    props: { size: options.size ?? "2" },
    states: { invalid, disabled, focusVisible: focused }
  }).root
  const shown = Match.value(options.type).pipe(
    Match.when("password", () => "•".repeat(options.value.length)),
    Match.orElse(() => options.value)
  )
  const { height: _height, ...frame } = input.box
  const tint = (text: { readonly fg?: string; readonly attributes?: number }) => ({
    ...text,
    attributes: (text.attributes ?? 0) | (root.text.attributes ?? 0)
  })
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      {Match.value(options.label).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <TuiText style={tint(label.text)}>{text}</TuiText>)
      )}
      <TuiBox style={{ ...frame, flexDirection: "row" }}>
        {Match.value(shown).pipe(
          Match.when("", () => <TuiText style={tint(description.text)}>{options.placeholder ?? " "}</TuiText>),
          Match.orElse((text) => <TuiText style={tint(input.text)}>{text}</TuiText>)
        )}
        {Match.value(focused).pipe(
          Match.when(true, () => <TuiText style={{ fg: input.box.borderColor ?? "" }}>▏</TuiText>),
          Match.orElse(() => null)
        )}
      </TuiBox>
      {Match.value(options.description).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <TuiText style={tint(description.text)}>{text}</TuiText>)
      )}
      {Match.value(invalid && options.error !== undefined).pipe(
        Match.when(true, () => <TuiText style={tint(error.text)}>{`✕ ${options.error ?? ""}`}</TuiText>),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
