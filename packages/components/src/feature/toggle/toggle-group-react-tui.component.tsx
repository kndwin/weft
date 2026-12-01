import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ToggleReactTui } from "./toggle-react-tui.component.tsx"
import type { ToggleTuiRecipe } from "./toggle.component.recipe.tui.ts"
import { ToggleGroupTuiRecipe } from "./toggle-group.component.recipe.tui.ts"

export const ToggleGroupReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof ToggleTuiRecipe> & {
  readonly look: Look
  readonly label: string
  readonly items: ReadonlyArray<{
    readonly value: string
    readonly label: string
    readonly disabled?: boolean | undefined
  }>
  readonly value: ReadonlyArray<string>
  readonly orientation?: "horizontal" | "vertical" | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: string | undefined
}) => {
  const vertical = options.orientation === "vertical"
  const { root } = getTuiStyles({
    recipe: ToggleGroupTuiRecipe,
    ...look,
    states: { vertical, disabled: options.disabled === true }
  })
  return (
    <TuiBox
      style={{
        ...root.box,
        flexDirection: Match.value(vertical).pipe(
          Match.when(true, () => "column" as const),
          Match.orElse(() => "row" as const)
        )
      }}
    >
      {options.items.map((entry) => (
        <ToggleReactTui
          key={entry.value}
          look={look}
          size={options.size}
          label={entry.label}
          pressed={options.value.includes(entry.value)}
          disabled={options.disabled === true || entry.disabled === true}
          focused={options.focused === entry.value}
        />
      ))}
    </TuiBox>
  )
}
