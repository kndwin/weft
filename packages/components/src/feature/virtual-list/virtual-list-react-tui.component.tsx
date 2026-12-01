import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match, Number } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import { VirtualListTuiRecipe } from "./virtual-list.component.recipe.tui.ts"

const format = (n: number) => n.toLocaleString("en-US")

export const VirtualListReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly count: number
  readonly offset?: number | undefined
  readonly visible?: number | undefined
  readonly item?: string | undefined
  readonly focused?: boolean | undefined
}) => {
  const { viewport, list, item } = getTuiStyles({
    recipe: VirtualListTuiRecipe,
    ...look,
    states: { focusVisible: options.focused === true }
  })
  const visible = Math.min(options.visible ?? 6, options.count)
  const room = Math.max(options.count - visible, 0)
  const offset = Number.clamp(options.offset ?? 0, { minimum: 0, maximum: room })
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => Math.round((offset / r) * (visible - 1)))
  )
  const name = options.item ?? "Row"
  const { height: _height, maxWidth: _maxWidth, ...frame } = viewport.box
  const { height: _itemHeight, ...row } = item.box
  return (
    <TuiBox style={{ flexDirection: "column", width: 34 }}>
      <TuiBox style={{ ...frame, flexDirection: "row" }}>
        <TuiBox style={{ flexDirection: "column", flexGrow: 1 }}>
          {Array.makeBy(visible, (index) => (
            <TuiBox key={index} style={{ ...row, flexDirection: "row", justifyContent: "space-between" }}>
              <TuiText style={viewport.text}>{`${name} ${format(offset + index + 1)}`}</TuiText>
              <TuiText style={list.text}>{`#${format(offset + index)}`}</TuiText>
            </TuiBox>
          ))}
        </TuiBox>
        <TuiBox style={{ flexDirection: "column", flexShrink: 0 }}>
          {Array.makeBy(visible, (index) =>
            Match.value(room > 0 && index === start).pipe(
              Match.when(true, () => (
                <TuiText key={index} style={viewport.text}>
                  █
                </TuiText>
              )),
              Match.orElse(() => (
                <TuiText key={index} style={{ fg: viewport.box.borderColor ?? "" }}>
                  │
                </TuiText>
              ))
            )
          )}
        </TuiBox>
      </TuiBox>
      <TextReactTui look={look} size="1" tone="muted">
        {`${options.label} ${format(offset + 1)}–${format(offset + visible)} of ${format(options.count)}`}
      </TextReactTui>
    </TuiBox>
  )
}
