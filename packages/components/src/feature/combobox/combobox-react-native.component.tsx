import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ComboboxNativeRecipe } from "./combobox.component.recipe.native.ts"

export const ComboboxReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly inputValue: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
  readonly value?: string | null | undefined
  readonly placeholder?: string | undefined
  readonly empty?: string | undefined
  readonly open?: boolean | undefined
  readonly highlighted?: string | undefined
  readonly focused?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly trigger?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly onInputValueChange?: ((value: string) => void) | undefined
}) => {
  const open = props.open === true
  const typed = props.inputValue !== ""
  const disabled = props.disabled === true
  const { root, label, group, input, button, popup, empty, indicator } = getNativeStyles({
    recipe: ComboboxNativeRecipe,
    ...props.look,
    states: { focused: props.focused === true || open, disabled }
  })
  const action = (glyph: string, name: string, onPress: () => void) => (
    <RN.Pressable
      key={name}
      role="button"
      accessibilityLabel={name}
      disabled={disabled}
      onPress={onPress}
      style={{ ...(button.view as RN.ViewStyle), flexDirection: "row" }}
    >
      <RN.Text style={button.text as RN.TextStyle}>{glyph}</RN.Text>
    </RN.Pressable>
  )
  const list = Match.value(props.items.length).pipe(
    Match.when(0, () => (
      <RN.View style={empty.view as RN.ViewStyle}>
        <RN.Text style={empty.text as RN.TextStyle}>{props.empty ?? "No results"}</RN.Text>
      </RN.View>
    )),
    Match.orElse(() =>
      props.items.map((item) => {
        const selected = item.value === props.value
        const { item: style } = getNativeStyles({
          recipe: ComboboxNativeRecipe,
          ...props.look,
          states: { highlighted: item.value === props.highlighted, selected, disabled: item.disabled === true }
        })
        return (
          <RN.View
            key={item.value}
            role="option"
            accessibilityState={{ selected, disabled: item.disabled === true }}
            style={{ ...(style.view as RN.ViewStyle), flexDirection: "row", justifyContent: "space-between" }}
          >
            <RN.Text style={{ ...(popup.text as RN.TextStyle), ...(style.text as RN.TextStyle) }}>{item.label}</RN.Text>
            <RN.Text style={{ ...(popup.text as RN.TextStyle), ...(indicator.text as RN.TextStyle) }}>
              {Match.value(selected).pipe(
                Match.when(true, () => "✓"),
                Match.orElse(() => "")
              )}
            </RN.Text>
          </RN.View>
        )
      })
    )
  )
  return (
    <RN.View style={{ ...(root.view as RN.ViewStyle), flexDirection: "column" }}>
      <RN.Text style={label.text as RN.TextStyle}>{props.label}</RN.Text>
      <RN.View style={{ ...(group.view as RN.ViewStyle), flexDirection: "row" }}>
        <RN.View role={"textbox" as RN.Role} accessibilityLabel={props.label} style={input.view as RN.ViewStyle}>
          <RN.Text
            numberOfLines={1}
            style={{
              ...(input.text as RN.TextStyle),
              ...Match.value(typed).pipe(
                Match.when(true, () => ({})),
                Match.orElse(() => ({ color: (empty.text as RN.TextStyle).color }))
              )
            }}
          >
            {Match.value(typed).pipe(
              Match.when(true, () => props.inputValue),
              Match.orElse(() => props.placeholder ?? "")
            )}
          </RN.Text>
        </RN.View>
        {Match.value(typed).pipe(
          Match.when(true, () => action("×", "Clear", () => props.onInputValueChange?.(""))),
          Match.orElse(() => null)
        )}
        {Match.value(props.trigger === false).pipe(
          Match.when(true, () => null),
          Match.orElse(() =>
            action(
              Match.value(open).pipe(
                Match.when(true, () => "⌃"),
                Match.orElse(() => "⌄")
              ),
              "Toggle",
              () => props.onOpenChange?.(!open)
            )
          )
        )}
      </RN.View>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <RN.View role={"listbox" as RN.Role} style={{ ...(popup.view as RN.ViewStyle), flexDirection: "column" }}>
            {list}
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
