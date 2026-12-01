import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ButtonNative } from "../../platform/button/button-native.component.ts"
import { ToolbarNativeRecipe } from "./toolbar.component.recipe.native.ts"

export const ToolbarNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label?: string | undefined
    readonly items: ReadonlyArray<
      | {
          readonly value: string
          readonly label: string
          readonly glyph?: string | undefined
          readonly pressed?: boolean | undefined
          readonly disabled?: boolean | undefined
          readonly onPress?: Msg | undefined
        }
      | "separator"
    >
  }
) => {
  const { root, separator } = getNativeStyles({ recipe: ToolbarNativeRecipe, ...look })
  return h.view
    .attr("role", "toolbar")
    .attr("accessibilityLabel", options.label ?? "")
    .style({ ...(root.view as UiNative.ViewStyle), flexDirection: "row", alignSelf: "flex-start" })
    .children(
      ...options.items.map((entry) =>
        Match.value(entry).pipe(
          Match.when("separator", () => h.view.style(separator.view as UiNative.ViewStyle)),
          Match.orElse((item) =>
            ButtonNative(h, look, {
              tone: "ghost",
              size: "1",
              label: item.glyph ?? item.label,
              pressed: item.pressed === true,
              disabled: item.disabled === true,
              onPress: item.onPress
            })
          )
        )
      )
    )
}
