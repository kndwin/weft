import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match, Option } from "effect"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import { SelectNativeRecipe } from "./select.component.recipe.native.ts"

export const SelectReactNative = ({
  look,
  value: selectedValue,
  items,
  label,
  placeholder,
  open: isOpen,
  highlighted,
  disabled,
  onOpenChange,
  ...props
}: Recipe.Props<typeof SelectNativeRecipe> & {
  readonly look: Look
  readonly value: string | null
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
  readonly label?: string | undefined
  readonly placeholder?: string | undefined
  readonly open?: boolean | undefined
  readonly highlighted?: string | undefined
  readonly disabled?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}) => {
  const open = isOpen === true
  const picked = Array.findFirst(items, (item) => item.value === selectedValue)
  const { root, trigger, value, icon, popup, indicator } = getNativeStyles({
    recipe: SelectNativeRecipe,
    ...look,
    props,
    states: { open, placeholder: Option.isNone(picked), disabled: disabled === true }
  })
  return (
    <RN.View style={{ ...(root.view as RN.ViewStyle), flexDirection: "column" }}>
      {Match.value(label).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => (
          <TextReactNative look={look} weight="semibold">
            {text}
          </TextReactNative>
        ))
      )}
      <RN.Pressable
        role="combobox"
        accessibilityLabel={label ?? ""}
        disabled={disabled === true}
        onPress={() => onOpenChange?.(!open)}
        accessibilityState={{ expanded: open, disabled: disabled === true }}
        style={{ ...(trigger.view as RN.ViewStyle), flexDirection: "row", justifyContent: "space-between" }}
      >
        <RN.Text style={{ ...(trigger.text as RN.TextStyle), ...(value.text as RN.TextStyle) }} numberOfLines={1}>
          {Option.match(picked, {
            onNone: () => placeholder ?? "",
            onSome: (item) => item.label
          })}
        </RN.Text>
        <RN.Text style={icon.text as RN.TextStyle}>
          {Match.value(open).pipe(
            Match.when(true, () => "⌃"),
            Match.orElse(() => "⌄")
          )}
        </RN.Text>
      </RN.Pressable>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <RN.View role={"listbox" as RN.Role} style={{ ...(popup.view as RN.ViewStyle), flexDirection: "column" }}>
            {items.map((item) => {
              const selected = item.value === selectedValue
              const { item: style } = getNativeStyles({
                recipe: SelectNativeRecipe,
                ...look,
                props,
                states: { highlighted: item.value === highlighted, selected, disabled: item.disabled === true }
              })
              return (
                <RN.View
                  key={item.value}
                  role="option"
                  accessibilityState={{ selected, disabled: item.disabled === true }}
                  style={{ ...(style.view as RN.ViewStyle), flexDirection: "row", justifyContent: "space-between" }}
                >
                  <RN.Text style={{ ...(popup.text as RN.TextStyle), ...(style.text as RN.TextStyle) }}>
                    {item.label}
                  </RN.Text>
                  <RN.Text style={{ ...(popup.text as RN.TextStyle), ...(indicator.text as RN.TextStyle) }}>
                    {Match.value(selected).pipe(
                      Match.when(true, () => "✓"),
                      Match.orElse(() => "")
                    )}
                  </RN.Text>
                </RN.View>
              )
            })}
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
