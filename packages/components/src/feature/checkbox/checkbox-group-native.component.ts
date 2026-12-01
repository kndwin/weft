import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CheckboxNative } from "./checkbox-native.component.ts"
import { CheckboxGroupNativeRecipe } from "./checkbox-group.component.recipe.native.ts"

export const CheckboxGroupNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
    readonly value: ReadonlyArray<string>
    readonly parentLabel?: string | undefined
    readonly disabled?: boolean | undefined
  }
) => {
  const disabled = options.disabled === true
  const { root, items } = getNativeStyles({ recipe: CheckboxGroupNativeRecipe, ...look, states: { disabled } })
  const picked = options.items.filter((item) => options.value.includes(item.value)).length
  const members = options.items.map((item) =>
    CheckboxNative(h, look, { label: item.label, checked: options.value.includes(item.value), disabled })
  )
  return h.view
    .attr("accessibilityLabel", options.label)
    .style({ ...(root.view as UiNative.ViewStyle), flexDirection: "column" })
    .children(
      ...Match.value(options.parentLabel).pipe(
        Match.when(undefined, () => members),
        Match.orElse((text) => [
          CheckboxNative(h, look, {
            label: text,
            checked: picked > 0 && picked === options.items.length,
            indeterminate: picked > 0 && picked < options.items.length,
            disabled
          }),
          h.view.style({ ...(items.view as UiNative.ViewStyle), flexDirection: "column" }).children(...members)
        ])
      )
    )
}
