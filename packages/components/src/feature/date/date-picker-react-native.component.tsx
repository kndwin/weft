import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { CalendarReactNative } from "./calendar-react-native.component.tsx"
import { DateFieldReactNative } from "./date-field-react-native.component.tsx"
import { DateFieldNativeRecipe } from "./date-field.component.recipe.native.ts"

export const DatePickerReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: string | null
  readonly month: string
  readonly today?: string | undefined
  readonly open?: boolean | undefined
  readonly focused?: boolean | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}) => {
  const open = props.open === true
  const { root, popup } = getNativeStyles({ recipe: DateFieldNativeRecipe, ...props.look, states: { open } })
  return (
    <RN.View style={{ ...(root.view as RN.ViewStyle), flexDirection: "column" }}>
      <DateFieldReactNative
        look={props.look}
        label={props.label}
        value={props.value}
        locale={props.locale}
        focused={props.focused}
        disabled={props.disabled}
        trigger={{ open }}
        onTriggerPress={() => props.onOpenChange?.(!open)}
      />
      {Match.value(open).pipe(
        Match.when(true, () => (
          <RN.View
            role="dialog"
            accessibilityLabel={props.label}
            style={{ ...(popup.view as RN.ViewStyle), alignSelf: "flex-start" }}
          >
            <CalendarReactNative
              look={props.look}
              month={props.month}
              value={props.value}
              today={props.today}
              locale={props.locale}
              framed={false}
            />
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
