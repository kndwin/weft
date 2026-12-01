import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { SortableListTuiRecipe } from "./sortable-list.component.recipe.tui.ts"

export const SortableListReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly items: ReadonlyArray<{ readonly id: string; readonly label: string }>
  readonly moving?: string | undefined
  readonly disabled?: boolean | undefined
}) => {
  const disabled = options.disabled === true
  const { list } = getTuiStyles({ recipe: SortableListTuiRecipe, ...look, states: { disabled } })
  const dim = list.text.attributes ?? 0
  const ink = (text: { readonly fg?: string; readonly attributes?: number }) => ({
    ...text,
    attributes: (text.attributes ?? 0) | dim
  })
  const row = (entry: { readonly id: string; readonly label: string }) => {
    const moving = entry.id === options.moving
    const { item, label, handle } = getTuiStyles({
      recipe: SortableListTuiRecipe,
      ...look,
      states: { disabled, focusVisible: moving }
    })
    const { border: _border, borderColor: _borderColor, ...frame } = item.box
    return (
      <TuiBox key={entry.id} style={{ ...frame, flexDirection: "row" }}>
        <TuiText style={ink(handle.text)}>⠿</TuiText>
        <TuiBox style={{ ...label.box, flexDirection: "row" }}>
          <TuiText style={ink({ ...list.text, ...item.text })}>{entry.label}</TuiText>
        </TuiBox>
        {Match.value(moving).pipe(
          Match.when(true, () => <TuiText style={ink(item.text)}>↕</TuiText>),
          Match.orElse(() => null)
        )}
      </TuiBox>
    )
  }
  return <TuiBox style={{ ...list.box, flexDirection: "column" }}>{options.items.map(row)}</TuiBox>
}
