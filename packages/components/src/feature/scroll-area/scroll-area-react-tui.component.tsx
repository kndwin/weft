import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match, Number } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import { ScrollAreaTuiRecipe } from "./scroll-area.component.recipe.tui.ts"

export const ScrollAreaReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly rows: ReadonlyArray<string>
  readonly label?: string | undefined
  readonly total?: number | undefined
  readonly offset?: number | undefined
  readonly width?: number | undefined
  readonly scrolling?: boolean | undefined
}) => {
  const scrolling = options.scrolling === true
  const { root, viewport, content, scrollbar, thumb } = getTuiStyles({
    recipe: ScrollAreaTuiRecipe,
    ...look,
    states: { scrolling }
  })
  const visible = options.rows.length
  const total = Math.max(options.total ?? visible, visible)
  const room = Math.max(total - visible, 0)
  const offset = Number.clamp(options.offset ?? 0, { minimum: 0, maximum: room })
  const size = Math.max(1, Math.round((visible * visible) / Math.max(total, 1)))
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => Math.round((offset / r) * (visible - size)))
  )
  const width = options.width ?? 44
  const inner = width - 2 - (content.box.paddingLeft ?? 0) - (content.box.paddingRight ?? 0) - 1
  const fit = (text: string) =>
    Match.value(text.length > inner).pipe(
      Match.when(true, () => `${text.slice(0, inner - 1)}…`),
      Match.orElse(() => text)
    )
  const { height: _height, width: _width, ...frame } = root.box
  const { height: _viewportHeight, ...port } = viewport.box
  return (
    <TuiBox style={{ ...frame, width, flexDirection: "row" }}>
      <TuiBox style={{ ...port, ...content.box, flexDirection: "column", flexGrow: 1 }}>
        {options.rows.map((row, index) => (
          <TextReactTui key={index} look={look} size="2">
            {fit(row)}
          </TextReactTui>
        ))}
      </TuiBox>
      <TuiBox style={{ flexDirection: "column", flexShrink: 0 }}>
        {Array.makeBy(visible, (index) =>
          Match.value(room > 0 && index >= start && index < start + size).pipe(
            Match.when(true, () => (
              <TuiText key={index} style={thumb.text}>
                █
              </TuiText>
            )),
            Match.orElse(() => (
              <TuiText key={index} style={scrollbar.text}>
                │
              </TuiText>
            ))
          )
        )}
      </TuiBox>
    </TuiBox>
  )
}
