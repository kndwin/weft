import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CalendarNative } from "./calendar-native.component.ts"
import { DateFieldNative } from "./date-field-native.component.ts"
import { DateFieldNativeRecipe } from "./date-field.component.recipe.native.ts"

export const DatePickerNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string | null
    readonly month: string
    readonly today?: string | undefined
    readonly open?: boolean | undefined
    readonly focused?: boolean | undefined
    readonly locale?: string | undefined
    readonly disabled?: boolean | undefined
    readonly onToggle?: Msg | undefined
  }
) => {
  const open = options.open === true
  const { root, popup } = getNativeStyles({ recipe: DateFieldNativeRecipe, ...look, states: { open } })
  return h.view.style({ ...(root.view as UiNative.ViewStyle), flexDirection: "column" }).children(
    DateFieldNative(h, look, {
      label: options.label,
      value: options.value,
      locale: options.locale,
      focused: options.focused,
      disabled: options.disabled,
      trigger: { open },
      onTrigger: options.onToggle
    }),
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.view
          .attr("role", "dialog")
          .attr("accessibilityLabel", options.label)
          .style({ ...(popup.view as UiNative.ViewStyle), alignSelf: "flex-start" })
          .children(
            CalendarNative(h, look, {
              month: options.month,
              value: options.value,
              today: options.today,
              locale: options.locale,
              framed: false
            })
          )
      ]),
      Match.orElse(() => [])
    )
  )
}
