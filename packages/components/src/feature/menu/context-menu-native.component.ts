import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ContextMenuNativeRecipe } from "./context-menu.component.recipe.native.ts"
import { MenuPopupNative } from "./menu-native.component.ts"

export const ContextMenuNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly open?: boolean | undefined
    readonly items: ReadonlyArray<
      | {
          readonly value: string
          readonly label: string
          readonly shortcut?: string | undefined
          readonly disabled?: boolean | undefined
          readonly danger?: boolean | undefined
        }
      | "separator"
    >
    readonly highlighted?: string | undefined
    readonly onPick?: ((value: string) => Msg) | undefined
  }
) => {
  const open = options.open !== false
  const { area } = getNativeStyles({ recipe: ContextMenuNativeRecipe, ...look, states: { open } })
  return h.view.style({ flexDirection: "column", alignItems: "stretch" }).children(
    h.view
      .attr("accessibilityHint", "Long-press for actions")
      .style({ ...(area.view as UiNative.ViewStyle), flexDirection: "row" })
      .children(h.text.style(area.text as UiNative.TextStyle).children(options.label)),
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.view
          .style({ paddingLeft: area.view["paddingInline"] ?? area.view["padding"] } as UiNative.ViewStyle)
          .children(
            MenuPopupNative(h, look, { items: options.items, highlighted: options.highlighted, onPick: options.onPick })
          )
      ]),
      Match.orElse(() => [])
    )
  )
}
