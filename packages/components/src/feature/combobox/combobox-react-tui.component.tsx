import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ComboboxTuiRecipe } from "./combobox.component.recipe.tui.ts"

export const ComboboxReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly inputValue: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
  readonly value?: string | null | undefined
  readonly placeholder?: string | undefined
  readonly empty?: string | undefined
  readonly open?: boolean | undefined
  readonly highlighted?: string | undefined
  readonly focused?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly trigger?: boolean | undefined
}) => {
  const open = options.open === true
  const typed = options.inputValue !== ""
  const { root, label, group, input, button, popup, empty, indicator } = getTuiStyles({
    recipe: ComboboxTuiRecipe,
    ...look,
    states: {
      focused: options.focused === true || open,
      disabled: options.disabled === true
    }
  })
  const row = (item: { readonly value: string; readonly label: string; readonly disabled?: boolean }) => {
    const selected = item.value === options.value
    const highlighted = item.value === options.highlighted
    const { item: style } = getTuiStyles({
      recipe: ComboboxTuiRecipe,
      ...look,
      states: { highlighted, selected, disabled: item.disabled === true }
    })
    return (
      <TuiBox key={item.value} style={{ ...style.box, flexDirection: "row", justifyContent: "space-between" }}>
        <TuiBox style={{ flexDirection: "row" }}>
          <TuiText style={indicator.text}>
            {Match.value(highlighted).pipe(
              Match.when(true, () => "▸ "),
              Match.orElse(() => "  ")
            )}
          </TuiText>
          <TuiText style={style.text}>{item.label}</TuiText>
        </TuiBox>
        <TuiText style={indicator.text}>
          {Match.value(selected).pipe(
            Match.when(true, () => "✓"),
            Match.orElse(() => " ")
          )}
        </TuiText>
      </TuiBox>
    )
  }
  const dim = (style: { readonly fg?: string; readonly attributes?: number }) => ({
    ...style,
    attributes: (style.attributes ?? 0) | (group.text.attributes ?? 0)
  })
  const action = (glyph: string) => (
    <TuiBox style={{ ...button.box, flexDirection: "row", justifyContent: "center", height: 1 }}>
      <TuiText style={dim(button.text)}>{glyph}</TuiText>
    </TuiBox>
  )
  const field = (
    <TuiBox style={{ ...group.box, flexDirection: "row", alignItems: "center" }}>
      <TuiBox style={{ ...input.box, flexDirection: "row", height: 1 }}>
        {Match.value(typed).pipe(
          Match.when(true, () => <TuiText style={dim(input.text)}>{options.inputValue}</TuiText>),
          Match.orElse(() => <TuiText style={dim(empty.text)}>{options.placeholder ?? ""}</TuiText>)
        )}
        {Match.value(options.focused === true || open).pipe(
          Match.when(true, () => <TuiText style={{ fg: group.box.borderColor }}>▏</TuiText>),
          Match.orElse(() => null)
        )}
      </TuiBox>
      {Match.value(typed).pipe(
        Match.when(true, () => action("×")),
        Match.orElse(() => null)
      )}
      {Match.value(options.trigger === false).pipe(
        Match.when(true, () => null),
        Match.orElse(() =>
          action(
            Match.value(open).pipe(
              Match.when(true, () => "▴"),
              Match.orElse(() => "▾")
            )
          )
        )
      )}
    </TuiBox>
  )
  const list = Match.value(options.items.length).pipe(
    Match.when(0, () => (
      <TuiBox style={empty.box}>
        <TuiText style={empty.text}>{options.empty ?? "No results"}</TuiText>
      </TuiBox>
    )),
    Match.orElse(() => options.items.map(row))
  )
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      <TuiText style={label.text}>{options.label}</TuiText>
      {field}
      {Match.value(open).pipe(
        Match.when(true, () => <TuiBox style={{ ...popup.box, flexDirection: "column" }}>{list}</TuiBox>),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
