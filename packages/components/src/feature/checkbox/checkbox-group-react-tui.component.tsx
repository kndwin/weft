import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CheckboxReactTui } from "./checkbox-react-tui.component.tsx"
import { CheckboxGroupTuiRecipe } from "./checkbox-group.component.recipe.tui.ts"

export const CheckboxGroupReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
  readonly value: ReadonlyArray<string>
  readonly parentLabel?: string | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: string | undefined
}) => {
  const disabled = options.disabled === true
  const { root, items } = getTuiStyles({ recipe: CheckboxGroupTuiRecipe, ...look, states: { disabled } })
  const picked = options.items.filter((item) => options.value.includes(item.value)).length
  const members = options.items.map((item) => (
    <CheckboxReactTui
      key={item.value}
      look={look}
      label={item.label}
      checked={options.value.includes(item.value)}
      disabled={disabled}
      focused={options.focused === item.value}
    />
  ))
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      {Match.value(options.parentLabel).pipe(
        Match.when(undefined, () => members),
        Match.orElse((text) => (
          <>
            <CheckboxReactTui
              look={look}
              label={text}
              checked={picked > 0 && picked === options.items.length}
              indeterminate={picked > 0 && picked < options.items.length}
              disabled={disabled}
              focused={options.focused === "parent"}
            />
            <TuiBox style={{ ...items.box, flexDirection: "column" }}>{members}</TuiBox>
          </>
        ))
      )}
    </TuiBox>
  )
}
