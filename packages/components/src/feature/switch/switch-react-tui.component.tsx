import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { SwitchTuiRecipe } from "./switch.component.recipe.tui.ts"

export const SwitchReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly checked: boolean
  readonly label?: string | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
}) => {
  const { root, track, thumb } = getTuiStyles({
    recipe: SwitchTuiRecipe,
    ...look,
    states: {
      checked: options.checked,
      disabled: options.disabled === true,
      focusVisible: options.focused === true
    }
  })
  return (
    <TuiBox style={{ ...root.box, flexDirection: "row", alignItems: "flex-start" }}>
      <TuiBox
        style={{
          ...track.box,
          flexDirection: "row",
          flexShrink: 0,
          justifyContent: Match.value(options.checked).pipe(
            Match.when(true, () => "flex-end" as const),
            Match.orElse(() => "flex-start" as const)
          )
        }}
      >
        <TuiText style={{ ...thumb.text, fg: thumb.box.backgroundColor }}>●</TuiText>
      </TuiBox>
      <TuiText style={{ ...root.text, flexShrink: 1 }}>{options.label ?? ""}</TuiText>
    </TuiBox>
  )
}
