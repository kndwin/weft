import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match } from "effect"
import { TextNative } from "../../platform/text/text-native.component.ts"
import { OtpFieldNativeRecipe } from "./otp-field.component.recipe.native.ts"

export const OtpFieldNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string
    readonly length?: number | undefined
    readonly focused?: number | undefined
    readonly invalid?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly hint?: string | undefined
  }
) => {
  const disabled = options.disabled === true
  const { root } = getNativeStyles({ recipe: OtpFieldNativeRecipe, ...look, states: { disabled } })
  const slot = (index: number) => {
    const char = options.value.charAt(index)
    const focused = options.focused === index
    const { slot: style } = getNativeStyles({
      recipe: OtpFieldNativeRecipe,
      ...look,
      states: { filled: char !== "", invalid: options.invalid === true, focusVisible: focused }
    })
    return h.view
      .attr("accessibilityLabel", `Digit ${index + 1}`)
      .style(style.view as UiNative.ViewStyle)
      .children(
        Match.value(char === "" && focused).pipe(
          Match.when(true, () =>
            h.view.style({
              width: style.view["borderWidth"],
              height: "50%",
              backgroundColor: style.view["borderColor"]
            } as UiNative.ViewStyle)
          ),
          Match.orElse(() => h.text.style(style.text as UiNative.TextStyle).children(char))
        )
      )
  }
  return h.view
    .attr("accessibilityLabel", options.label)
    .prop("accessibilityState", { disabled })
    .style({ flexDirection: "column", gap: (root.view as { readonly gap?: number }).gap ?? 0 })
    .children(
      TextNative(h, look, { size: "2", weight: "medium", children: options.label }),
      h.view.style(root.view as UiNative.ViewStyle).children(...Array.makeBy(options.length ?? 6, slot)),
      ...Match.value(options.hint).pipe(
        Match.when(undefined, () => []),
        Match.orElse((text) => [TextNative(h, look, { size: "2", tone: "muted", children: text })])
      )
    )
}
