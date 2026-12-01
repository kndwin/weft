import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ToggleTuiRecipe } from "./toggle.component.recipe.tui.ts"

export const ToggleReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof ToggleTuiRecipe> & {
  readonly look: Look
  readonly label: string
  readonly pressed: boolean
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
}) => {
  const { label: _label, pressed: _pressed, disabled: _disabled, focused: _focused, ...props } = options
  const { root } = getTuiStyles({
    recipe: ToggleTuiRecipe,
    ...look,
    props,
    states: {
      pressed: options.pressed,
      disabled: options.disabled === true,
      focusVisible: options.focused === true
    }
  })
  const {
    backgroundColor,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    border: _border,
    borderColor: _color,
    ...layout
  } = root.box
  const width = Math.max(
    options.label.length + (paddingLeft ?? 0) + (paddingRight ?? 0),
    Match.value(layout.minWidth).pipe(
      Match.when(Match.number, (n) => n),
      Match.orElse(() => 0)
    )
  )
  const edge = { fg: backgroundColor ?? "transparent" }
  return (
    <TuiBox style={{ ...layout, flexDirection: "column", gap: 0 }}>
      <TuiText style={edge}>{Tui.HalfBlock.top.repeat(width)}</TuiText>
      <TuiBox
        style={{
          backgroundColor,
          paddingTop,
          paddingRight,
          paddingBottom,
          paddingLeft,
          flexDirection: "row",
          justifyContent: "center",
          flexGrow: 1
        }}
      >
        <TuiText style={root.text}>{options.label}</TuiText>
      </TuiBox>
      <TuiText style={edge}>{Tui.HalfBlock.bottom.repeat(width)}</TuiText>
    </TuiBox>
  )
}
