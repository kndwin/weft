import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { Array, Match, Number } from "effect"
import { TextNative } from "../../platform/text/text-native.component.ts"
import { VirtualListNativeRecipe } from "./virtual-list.component.recipe.native.ts"

export const VirtualListNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly count: number
    readonly offset?: number | undefined
    readonly visible?: number | undefined
    readonly item?: string | undefined
  }
) => {
  const { viewport, list, item } = getNativeStyles({ recipe: VirtualListNativeRecipe, ...look, states: {} })
  const visible = Math.min(options.visible ?? 6, options.count)
  const room = Math.max(options.count - visible, 0)
  const offset = Number.clamp(options.offset ?? 0, { minimum: 0, maximum: room })
  const size = Math.max(visible / Math.max(options.count, 1), 0.08)
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => (offset / r) * (1 - size))
  )
  const format = (n: number) => n.toLocaleString("en-US")
  const name = options.item ?? "Row"
  const { height: _height, ...frame } = viewport.view as UiNative.ViewStyle
  const inset = (list.view as { readonly padding?: number }).padding ?? 0
  return h.view.style({ flexDirection: "column", gap: inset }).children(
    h.view
      .attr("accessibilityLabel", options.label)
      .style(frame)
      .children(
        ...Array.makeBy(visible, (index) =>
          h.view
            .style({
              ...(item.view as UiNative.ViewStyle),
              ...Match.value(index === visible - 1).pipe(
                Match.when(true, () => ({ borderBottomWidth: 0 })),
                Match.orElse(() => ({}))
              )
            })
            .children(
              h.text
                .style({ ...(viewport.text as UiNative.TextStyle), fontVariant: ["tabular-nums"] })
                .children(`${name} ${format(offset + index + 1)}`)
            )
        ),
        h.view
          .style({ position: "absolute", top: 4, bottom: 4, right: 3, width: 3 } as UiNative.ViewStyle)
          .children(
            h.view.style({
              ...(list.view as UiNative.ViewStyle),
              position: "absolute",
              left: 0,
              right: 0,
              top: `${start * 100}%`,
              height: `${size * 100}%`
            } as UiNative.ViewStyle)
          )
      ),
    TextNative(h, look, {
      size: "1",
      tone: "muted",
      children: `${options.label} ${format(offset + 1)}–${format(offset + visible)} of ${format(options.count)}`
    })
  )
}
