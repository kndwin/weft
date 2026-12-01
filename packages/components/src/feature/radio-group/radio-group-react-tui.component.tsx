import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { RadioGroupTuiRecipe } from "./radio-group.component.recipe.tui.ts"

export const RadioGroupReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: string | null
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
  readonly orientation?: "horizontal" | "vertical" | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: string | undefined
}) => {
  const props = { orientation: options.orientation ?? "vertical" }
  const { root } = getTuiStyles({
    recipe: RadioGroupTuiRecipe,
    ...look,
    props,
    states: { disabled: options.disabled === true }
  })
  return (
    <TuiBox style={root.box}>
      {options.items.map((entry) => {
        const checked = options.value === entry.value
        const { item, radio } = getTuiStyles({
          recipe: RadioGroupTuiRecipe,
          ...look,
          props,
          states: {
            checked,
            disabled: options.disabled === true || entry.disabled === true,
            focusVisible: options.focused === entry.value
          }
        })
        return (
          <TuiBox key={entry.value} style={{ ...item.box, flexDirection: "row", alignItems: "flex-start" }}>
            <TuiText style={{ ...radio.text, flexShrink: 0, wrapMode: "none" }}>
              {Match.value(checked).pipe(
                Match.when(true, () => "(●)"),
                Match.orElse(() => "( )")
              )}
            </TuiText>
            <TuiText
              style={{
                ...root.text,
                ...item.text,
                flexShrink: 1,
                attributes: (item.text.attributes ?? 0) | (radio.text.attributes ?? 0)
              }}
            >
              {entry.label}
            </TuiText>
          </TuiBox>
        )
      })}
    </TuiBox>
  )
}
