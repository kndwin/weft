import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CheckboxNativeRecipe } from "./checkbox.component.recipe.native.ts"

export const CheckboxNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly checked: boolean
    readonly label?: string | undefined
    readonly indeterminate?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly onToggle?: Msg | undefined
  }
) => {
  const indeterminate = options.indeterminate === true
  const checked = options.checked && !indeterminate
  const { root, box, indicator } = getNativeStyles({
    recipe: CheckboxNativeRecipe,
    ...look,
    states: { checked, indeterminate, disabled: options.disabled === true }
  })
  const mark = Match.value({ checked, indeterminate }).pipe(
    Match.when({ indeterminate: true }, () => ["−"]),
    Match.when({ checked: true }, () => ["✓"]),
    Match.orElse((): ReadonlyArray<string> => [])
  )
  return Pressable(h, { onPress: options.onToggle, props: { disabled: options.disabled } })
    .attr("role", "checkbox")
    .prop("accessibilityState", {
      checked: Match.value(indeterminate).pipe(
        Match.when(true, () => "mixed" as const),
        Match.orElse(() => checked)
      ),
      disabled: options.disabled === true
    })
    .style({ ...(root.view as UiNative.ViewStyle), flexDirection: "row" })
    .children(
      h.view
        .style(box.view as UiNative.ViewStyle)
        .children(
          ...mark.map((glyph) => h.text.style({ ...box.text, ...indicator.text } as UiNative.TextStyle).children(glyph))
        ),
      h.text.style(root.text as UiNative.TextStyle).children(options.label ?? "")
    )
}
