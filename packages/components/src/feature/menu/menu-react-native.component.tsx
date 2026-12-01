import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ButtonReactNative } from "../../platform/button/button-react-native.component.tsx"
import { MenuNativeRecipe } from "./menu.component.recipe.native.ts"

export type MenuReactNativeItem =
  | {
      readonly value: string
      readonly label: string
      readonly shortcut?: string | undefined
      readonly disabled?: boolean | undefined
      readonly danger?: boolean | undefined
    }
  | "separator"

export const MenuPopupReactNative = (props: {
  readonly look: Look
  readonly items: ReadonlyArray<MenuReactNativeItem>
  readonly highlighted?: string | undefined
  readonly onSelect?: ((value: string) => void) | undefined
}) => {
  const { positioner, popup, separator, dangerItem } = getNativeStyles({ recipe: MenuNativeRecipe, ...props.look })
  const muted = getNativeStyles({ recipe: MenuNativeRecipe, ...props.look, states: { disabled: true } }).item
  return (
    <RN.View style={{ ...(positioner.view as RN.ViewStyle), alignSelf: "stretch" }}>
      <RN.View role="menu" style={popup.view as RN.ViewStyle}>
        {props.items.map((entry, index) =>
          Match.value(entry).pipe(
            Match.when("separator", () => <RN.View key={index} style={separator.view as RN.ViewStyle} />),
            Match.orElse(({ value, label, shortcut, disabled, danger }) => {
              const item = getNativeStyles({
                recipe: MenuNativeRecipe,
                ...props.look,
                states: { highlighted: props.highlighted === value, disabled: disabled === true }
              }).item
              const text = {
                ...popup.text,
                ...item.text,
                ...Match.value(danger).pipe(
                  Match.when(true, () => dangerItem.text),
                  Match.orElse(() => ({}))
                )
              }
              return (
                <RN.Pressable
                  key={index}
                  role="menuitem"
                  disabled={disabled === true}
                  onPress={() => props.onSelect?.(value)}
                  accessibilityState={{ disabled: disabled === true, selected: props.highlighted === value }}
                  style={
                    {
                      ...(item.view as RN.ViewStyle),
                      flexDirection: "row",
                      justifyContent: "space-between",
                      gap: item.view["paddingInline"]
                    } as RN.ViewStyle
                  }
                >
                  <RN.Text style={text as RN.TextStyle}>{label}</RN.Text>
                  <RN.Text style={{ ...text, opacity: muted.view["opacity"] } as RN.TextStyle}>
                    {shortcut ?? ""}
                  </RN.Text>
                </RN.Pressable>
              )
            })
          )
        )}
      </RN.View>
    </RN.View>
  )
}

export const MenuReactNative = (props: {
  readonly look: Look
  readonly trigger: string
  readonly open?: boolean | undefined
  readonly items: ReadonlyArray<MenuReactNativeItem>
  readonly highlighted?: string | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly onSelect?: ((value: string) => void) | undefined
}) => {
  const open = props.open !== false
  return (
    <RN.View style={{ flexDirection: "column", alignItems: "stretch" }}>
      <RN.View style={{ flexDirection: "row" }}>
        <ButtonReactNative
          look={props.look}
          tone="neutral"
          label={`${props.trigger} ▾`}
          onPress={() => props.onOpenChange?.(!open)}
        />
      </RN.View>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <MenuPopupReactNative
            look={props.look}
            items={props.items}
            highlighted={props.highlighted}
            onSelect={props.onSelect}
          />
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
