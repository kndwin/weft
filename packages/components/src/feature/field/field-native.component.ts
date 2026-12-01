import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { FieldNativeRecipe } from "./field.component.recipe.native.ts"
import { InputNativeRecipe } from "./input.component.recipe.native.ts"

export const FieldNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly value: string
    readonly label?: string | undefined
    readonly placeholder?: string | undefined
    readonly description?: string | undefined
    readonly error?: string | undefined
    readonly invalid?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: boolean | undefined
    readonly type?: string | undefined
    readonly size?: "1" | "2" | undefined
  }
) => {
  const invalid = options.invalid === true
  const disabled = options.disabled === true
  const { root, label, description, error } = getNativeStyles({
    recipe: FieldNativeRecipe,
    ...look,
    states: { disabled, invalid }
  })
  const input = getNativeStyles({
    recipe: InputNativeRecipe,
    ...look,
    props: { size: options.size ?? "2" },
    states: { invalid, disabled, focusVisible: options.focused === true }
  }).root
  const shown = Match.value(options.type).pipe(
    Match.when("password", () => "•".repeat(options.value.length)),
    Match.orElse(() => options.value)
  )
  return h.view
    .attr("accessibilityLabel", options.label ?? options.placeholder ?? "")
    .style(root.view as UiNative.ViewStyle)
    .children(
      Match.value(options.label).pipe(
        Match.when(undefined, () => undefined),
        Match.orElse((text) => h.text.style(label.text as UiNative.TextStyle).children(text))
      ),
      h.view.style(input.view as UiNative.ViewStyle).children(
        Match.value(shown).pipe(
          Match.when("", () =>
            h.text
              .style({ ...(input.text as UiNative.TextStyle), color: description.text["color"] as string })
              .children(options.placeholder ?? "")
          ),
          Match.orElse((text) => h.text.style(input.text as UiNative.TextStyle).children(text))
        )
      ),
      Match.value(options.description).pipe(
        Match.when(undefined, () => undefined),
        Match.orElse((text) => h.text.style(description.text as UiNative.TextStyle).children(text))
      ),
      Match.value(invalid && options.error !== undefined).pipe(
        Match.when(true, () => h.text.style(error.text as UiNative.TextStyle).children(options.error ?? "")),
        Match.orElse(() => undefined)
      )
    )
}
