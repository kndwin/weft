import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CheckboxTuiRecipe } from "./checkbox.component.recipe.tui.ts"

export const CheckboxReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly checked: boolean
  readonly label?: string | undefined
  readonly indeterminate?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
}) => {
  const indeterminate = options.indeterminate === true
  const { root, box } = getTuiStyles({
    recipe: CheckboxTuiRecipe,
    ...look,
    states: {
      checked: options.checked || indeterminate,
      disabled: options.disabled === true,
      focusVisible: options.focused === true
    }
  })
  const glyph = Match.value({ checked: options.checked, indeterminate }).pipe(
    Match.when({ indeterminate: true }, () => "[−]"),
    Match.when({ checked: true }, () => "[✓]"),
    Match.orElse(() => "[ ]")
  )
  return (
    <TuiBox style={{ ...root.box, flexDirection: "row", alignItems: "flex-start" }}>
      <TuiText style={{ ...box.text, flexShrink: 0, wrapMode: "none" }}>{glyph}</TuiText>
      <TuiText style={{ ...root.text, flexShrink: 1 }}>{options.label ?? ""}</TuiText>
    </TuiBox>
  )
}
