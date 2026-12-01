import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match } from "effect"
import * as RN from "react-native"
import { MenubarNativeRecipe } from "./menubar.component.recipe.native.ts"
import { MenuPopupReactNative, type MenuReactNativeItem } from "./menu-react-native.component.tsx"

export const MenubarReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly menus: ReadonlyArray<{ readonly name: string; readonly items: ReadonlyArray<MenuReactNativeItem> }>
  readonly open?: string | null | undefined
  readonly highlighted?: string | undefined
  readonly onOpenChange?: ((menu: string) => void) | undefined
  readonly onSelect?: ((value: string) => void) | undefined
}) => {
  const { root } = getNativeStyles({ recipe: MenubarNativeRecipe, ...props.look })
  const getTrigger = (name: string) =>
    getNativeStyles({ recipe: MenubarNativeRecipe, ...props.look, states: { open: props.open === name } }).trigger
  const index = Array.findFirstIndex(props.menus, ({ name }) => name === props.open)
  const before = Match.value(index).pipe(
    Match.tag("Some", ({ value }) => props.menus.slice(0, value)),
    Match.orElse(() => [])
  )
  const inset = Number(root.view["padding"] ?? 0) + Number(root.view["borderWidth"] ?? 0)
  const menu = Array.findFirst(props.menus, ({ name }) => name === props.open)
  return (
    <RN.View style={{ flexDirection: "column", alignItems: "stretch" }}>
      <RN.View
        role="menubar"
        accessibilityLabel={props.label}
        style={{ ...(root.view as RN.ViewStyle), flexDirection: "row", alignSelf: "flex-start" }}
      >
        {props.menus.map(({ name }) => {
          const trigger = getTrigger(name)
          return (
            <RN.Pressable
              key={name}
              role="menuitem"
              onPress={() => props.onOpenChange?.(name)}
              accessibilityState={{ expanded: props.open === name }}
              style={{ ...(trigger.view as RN.ViewStyle), justifyContent: "center" }}
            >
              <RN.Text style={trigger.text as RN.TextStyle}>{name}</RN.Text>
            </RN.Pressable>
          )
        })}
      </RN.View>
      {Match.value(menu).pipe(
        Match.tag("Some", ({ value }) => (
          <RN.View
            style={
              {
                flexDirection: "row",
                alignItems: "flex-start",
                paddingLeft: inset,
                gap: root.view["gap"]
              } as RN.ViewStyle
            }
          >
            {before.map(({ name }) => (
              <RN.View key={name} style={{ ...(getTrigger(name).view as RN.ViewStyle), height: 0, opacity: 0 }}>
                <RN.Text style={getTrigger(name).text as RN.TextStyle}>{name}</RN.Text>
              </RN.View>
            ))}
            <RN.View style={{ flexGrow: 1 }}>
              <MenuPopupReactNative
                look={props.look}
                items={value.items}
                highlighted={props.highlighted}
                onSelect={props.onSelect}
              />
            </RN.View>
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
