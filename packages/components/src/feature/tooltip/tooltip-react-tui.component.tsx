import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Match } from "effect"
import { ButtonReactTui } from "../../platform/button/button-react-tui.component.tsx"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TooltipTuiRecipe } from "./tooltip.component.recipe.tui.ts"

export const TooltipReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly trigger: string
  readonly content: string
  readonly open?: boolean | undefined
}) => {
  const { popup } = getTuiStyles({ recipe: TooltipTuiRecipe, ...look, states: { open: options.open !== false } })
  const { backgroundColor, paddingLeft, paddingRight } = popup.box
  const width = options.content.length + (paddingLeft ?? 0) + (paddingRight ?? 0)
  const edge = { fg: backgroundColor ?? "transparent" }
  const bubble = Match.value(popup.half).pipe(
    Match.when(true, () => (
      <TuiBox style={{ flexDirection: "column" }}>
        <TuiText style={edge}>{Tui.HalfBlock.top.repeat(width)}</TuiText>
        <TuiBox style={{ backgroundColor, paddingLeft, paddingRight }}>
          <TuiText style={popup.text}>{options.content}</TuiText>
        </TuiBox>
        <TuiText style={edge}>{Tui.HalfBlock.bottom.repeat(width)}</TuiText>
      </TuiBox>
    )),
    Match.orElse(() => (
      <TuiBox style={popup.box}>
        <TuiText style={popup.text}>{options.content}</TuiText>
      </TuiBox>
    ))
  )
  return (
    <TuiBox style={{ flexDirection: "column", alignItems: "center" }}>
      <ButtonReactTui look={look} label={options.trigger} tone="ghost" focused={options.open !== false} />
      {Match.value(options.open !== false).pipe(
        Match.when(true, () => bubble),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
