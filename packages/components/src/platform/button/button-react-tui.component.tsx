import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Match } from "effect"
import { TuiBox, TuiText } from "../opentui-react/opentui-react.component.tsx"
import { ButtonTuiRecipe } from "./button.component.recipe.tui.ts"

export type ButtonReactTuiOptions = Recipe.Props<typeof ButtonTuiRecipe> & {
  readonly label: string
  readonly focused?: boolean
  readonly disabled?: boolean
  readonly pressed?: boolean
}

export const ButtonReactTui = ({ look, ...options }: ButtonReactTuiOptions & { readonly look: Look }) => {
  const { root } = getTuiStyles({
    recipe: ButtonTuiRecipe,
    ...look,
    props: options,
    states: {
      focusVisible: options.focused === true,
      disabled: options.disabled === true,
      pressed: options.pressed === true
    }
  })
  const { backgroundColor, paddingTop, paddingRight, paddingBottom, paddingLeft, ...borderOnly } = root.box
  const fill = (
    <TuiBox
      style={{
        backgroundColor,
        paddingTop,
        paddingRight,
        paddingBottom,
        paddingLeft,
        flexGrow: 1,
        alignItems: "center"
      }}
    >
      <TuiText style={root.text}>{options.label}</TuiText>
    </TuiBox>
  )
  return Match.value(root.half).pipe(
    Match.when(true, () => {
      const { border: _border, borderColor: _color, ...layout } = borderOnly
      const edge = { fg: backgroundColor ?? "transparent", wrapMode: "none" as const }
      const align = Match.value(layout.width).pipe(
        Match.when(Match.string, () => "stretch" as const),
        Match.orElse(() => "center" as const)
      )
      const width = Match.value(layout.width).pipe(
        Match.when(Match.number, (cells) => cells),
        Match.when(Match.string, () => 512),
        Match.orElse(() => options.label.length + (paddingLeft ?? 0) + (paddingRight ?? 0))
      )
      return (
        <TuiBox style={{ ...layout, flexDirection: "column", alignItems: align, gap: 0, overflow: "hidden" }}>
          <TuiText style={edge}>{Tui.HalfBlock.top.repeat(width)}</TuiText>
          {fill}
          <TuiText style={edge}>{Tui.HalfBlock.bottom.repeat(width)}</TuiText>
        </TuiBox>
      )
    }),
    Match.orElse(() => <TuiBox style={borderOnly}>{fill}</TuiBox>)
  )
}
