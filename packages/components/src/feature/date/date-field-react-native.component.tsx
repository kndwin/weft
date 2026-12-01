import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match } from "effect"
import * as RN from "react-native"
import { CalendarNativeRecipe } from "./calendar.component.recipe.native.ts"
import { DateFieldNativeRecipe } from "./date-field.component.recipe.native.ts"
import { getDateSegments } from "./date.pure.ts"
import type { DateSegment } from "./date.schema.ts"

export const DateFieldReactNative = ({
  look,
  onTriggerPress,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: string | null
  readonly locale?: string | undefined
  readonly segment?: "day" | "month" | "year" | undefined
  readonly focused?: boolean | undefined
  readonly invalid?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly trigger?: { readonly open: boolean } | undefined
  readonly onTriggerPress?: (() => void) | undefined
}) => {
  const disabled = options.disabled === true
  const open = options.trigger?.open === true
  const focused = options.focused === true || options.segment !== undefined
  const { root, label, group, input, trigger } = getNativeStyles({
    recipe: DateFieldNativeRecipe,
    ...look,
    states: { disabled, open, invalid: options.invalid === true, focusVisible: focused }
  })
  const { weekday: muted, header } = getNativeStyles({ recipe: CalendarNativeRecipe, ...look })
  const { day: active } = getNativeStyles({ recipe: CalendarNativeRecipe, ...look, states: { selected: true } })
  const inputView = input.view as RN.ViewStyle
  const inputText = input.text as RN.TextStyle
  const mutedText = { ...inputText, color: (muted.text as RN.TextStyle).color }
  const headerView = header.view as RN.ViewStyle & { readonly paddingInline?: number }
  const inset = Number(headerView.paddingInline ?? 0)
  const piece = (segment: DateSegment, index: number) =>
    Match.value(segment.kind === options.segment).pipe(
      Match.when(true, () => (
        <RN.View
          key={`piece-${index}`}
          style={{
            backgroundColor: (active.view as RN.ViewStyle).backgroundColor,
            borderRadius: inset,
            paddingHorizontal: inset
          }}
        >
          <RN.Text style={{ ...inputText, color: (active.text as RN.TextStyle).color }}>{segment.text}</RN.Text>
        </RN.View>
      )),
      Match.orElse(() => (
        <RN.View key={`piece-${index}`} style={{ paddingHorizontal: inset }}>
          <RN.Text
            style={Match.value(segment.placeholder).pipe(
              Match.when(true, () => mutedText),
              Match.orElse(() => inputText)
            )}
          >
            {segment.text}
          </RN.Text>
        </RN.View>
      ))
    )
  return (
    <RN.View style={{ ...(root.view as RN.ViewStyle), flexDirection: "column" }}>
      <RN.Text style={label.text as RN.TextStyle}>{options.label}</RN.Text>
      <RN.View style={{ ...(group.view as RN.ViewStyle), flexDirection: "row" }}>
        <RN.View
          role="group"
          accessibilityLabel={options.label}
          style={{ ...inputView, flexDirection: "row", alignItems: "center" }}
        >
          {Array.flatMap(getDateSegments(options), (segment, index) =>
            Match.value(index).pipe(
              Match.when(0, () => [piece(segment, index)]),
              Match.orElse(() => [
                <RN.Text key={`slash-${index}`} style={mutedText}>
                  /
                </RN.Text>,
                piece(segment, index)
              ])
            )
          )}
        </RN.View>
        {Match.value(options.trigger).pipe(
          Match.when(undefined, () => null),
          Match.orElse(() => (
            <RN.Pressable
              role="button"
              accessibilityLabel="Choose date"
              disabled={disabled}
              onPress={onTriggerPress}
              accessibilityState={{ expanded: open, disabled }}
              style={{ ...(trigger.view as RN.ViewStyle), alignItems: "center", justifyContent: "center" }}
            >
              <RN.Text style={trigger.text as RN.TextStyle}>▦</RN.Text>
            </RN.Pressable>
          ))
        )}
      </RN.View>
    </RN.View>
  )
}
