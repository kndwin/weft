import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ButtonNative } from "../../platform/button/button-native.component.ts"
import { TooltipNativeRecipe } from "./tooltip.component.recipe.native.ts"

export const TooltipNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly content: string
    readonly label?: string | undefined
    readonly open?: boolean | undefined
    readonly onPress?: Msg | undefined
  }
) => {
  const { positioner, popup } = getNativeStyles({
    recipe: TooltipNativeRecipe,
    ...look,
    states: { open: options.open !== false }
  })
  return h.view.style({ ...(positioner.view as UiNative.ViewStyle), alignItems: "center" }).children(
    ButtonNative(h, look, { label: options.trigger, tone: "ghost", onPress: options.onPress }).attr(
      "accessibilityLabel",
      options.label ?? options.content
    ),
    ...Match.value(options.open !== false).pipe(
      Match.when(true, () => [
        h.view
          .attr("role", "tooltip")
          .style(popup.view as UiNative.ViewStyle)
          .children(h.text.style(popup.text as UiNative.TextStyle).children(options.content))
      ]),
      Match.orElse(() => [])
    )
  )
}
