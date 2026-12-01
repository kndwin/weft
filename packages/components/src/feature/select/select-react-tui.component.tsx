import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match, Option } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import { SelectTuiRecipe } from "./select.component.recipe.tui.ts"

export const SelectReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof SelectTuiRecipe> & {
  readonly look: Look
  readonly value: string | null
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
  readonly label?: string | undefined
  readonly placeholder?: string | undefined
  readonly open?: boolean | undefined
  readonly highlighted?: string | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
}) => {
  const open = options.open === true
  const picked = Array.findFirst(options.items, (item) => item.value === options.value)
  const { root, trigger, icon, popup, indicator } = getTuiStyles({
    recipe: SelectTuiRecipe,
    ...look,
    props: options,
    states: {
      open,
      placeholder: Option.isNone(picked),
      disabled: options.disabled === true,
      focusVisible: options.focused === true
    }
  })
  const row = (item: { readonly value: string; readonly label: string; readonly disabled?: boolean }) => {
    const selected = item.value === options.value
    const highlighted = item.value === options.highlighted
    const { item: style } = getTuiStyles({
      recipe: SelectTuiRecipe,
      ...look,
      props: options,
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
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      {Match.value(options.label).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => (
          <TextReactTui look={look} weight="semibold">
            {text}
          </TextReactTui>
        ))
      )}
      <TuiBox style={{ ...trigger.box, flexDirection: "row", justifyContent: "space-between" }}>
        <TuiText style={trigger.text}>
          {Option.match(picked, {
            onNone: () => options.placeholder ?? "",
            onSome: (item) => item.label
          })}
        </TuiText>
        <TuiText style={icon.text}>
          {Match.value(open).pipe(
            Match.when(true, () => "▴"),
            Match.orElse(() => "▾")
          )}
        </TuiText>
      </TuiBox>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <TuiBox style={{ ...popup.box, flexDirection: "column" }}>{options.items.map(row)}</TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
