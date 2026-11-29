import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { Match, Number } from "effect"
import { TextNative } from "../../platform/text/text-native.component.ts"
import { ScrollAreaNativeRecipe } from "./scroll-area.component.recipe.native.ts"

export const ScrollAreaNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly rows: ReadonlyArray<string>
    readonly label?: string | undefined
    readonly total?: number | undefined
    readonly offset?: number | undefined
    readonly scrolling?: boolean | undefined
  }
) => {
  const { root, viewport, content, scrollbar, thumb } = getNativeStyles({
    recipe: ScrollAreaNativeRecipe,
    ...look,
    states: { scrolling: options.scrolling === true }
  })
  const visible = options.rows.length
  const total = Math.max(options.total ?? visible, visible)
  const room = Math.max(total - visible, 0)
  const offset = Number.clamp(options.offset ?? 0, { minimum: 0, maximum: room })
  const size = visible / Math.max(total, 1)
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => (offset / r) * (1 - size))
  )
  const { height: _height, ...frame } = root.view as UiNative.ViewStyle
  const { height: _viewportHeight, ...port } = viewport.view as UiNative.ViewStyle
  return h.view
    .attr("accessibilityLabel", options.label ?? "")
    .style(frame)
    .children(
      h.view
        .style(port)
        .children(
          h.view
            .style(content.view as UiNative.ViewStyle)
            .children(
              ...options.rows.map((row) => TextNative(h, look, { size: "2", truncate: true, children: row }))
            )
        ),
      h.view
        .style(scrollbar.view as UiNative.ViewStyle)
        .children(
          h.view.style({
            ...(thumb.view as UiNative.ViewStyle),
            top: `${start * 100}%`,
            height: `${size * 100}%`,
            left: 0,
            right: 0
          } as UiNative.ViewStyle)
        )
    )
}
