import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { Array, Match } from "effect"
import { MenubarNativeRecipe } from "./menubar.component.recipe.native.ts"
import { MenuPopupNative } from "./menu-native.component.ts"

export const MenubarNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly menus: ReadonlyArray<{
      readonly name: string
      readonly items: ReadonlyArray<
        | {
            readonly value: string
            readonly label: string
            readonly shortcut?: string | undefined
            readonly disabled?: boolean | undefined
            readonly danger?: boolean | undefined
          }
        | "separator"
      >
    }>
    readonly open?: string | null | undefined
    readonly highlighted?: string | undefined
    readonly onOpen?: ((menu: string) => Msg) | undefined
    readonly onPick?: ((value: string) => Msg) | undefined
  }
) => {
  const { root } = getNativeStyles({ recipe: MenubarNativeRecipe, ...look })
  const getTrigger = (name: string) =>
    getNativeStyles({ recipe: MenubarNativeRecipe, ...look, states: { open: options.open === name } }).trigger
  const index = Array.findFirstIndex(options.menus, ({ name }) => name === options.open)
  const before = Match.value(index).pipe(
    Match.tag("Some", ({ value }) => options.menus.slice(0, value)),
    Match.orElse(() => [])
  )
  const inset = Number(root.view["padding"] ?? 0) + Number(root.view["borderWidth"] ?? 0)
  const menu = Array.findFirst(options.menus, ({ name }) => name === options.open)
  return h.view.style({ flexDirection: "column", alignItems: "stretch" }).children(
    h.view
      .attr("role", "menubar")
      .attr("accessibilityLabel", options.label)
      .style({ ...(root.view as UiNative.ViewStyle), flexDirection: "row", alignSelf: "flex-start" })
      .children(
        ...options.menus.map(({ name }) => {
          const trigger = getTrigger(name)
          return Pressable(h, { onPress: options.onOpen?.(name) })
            .attr("role", "menuitem")
            .prop("accessibilityState", { expanded: options.open === name })
            .style({ ...(trigger.view as UiNative.ViewStyle), justifyContent: "center" })
            .children(h.text.style(trigger.text as UiNative.TextStyle).children(name))
        })
      ),
    ...Match.value(menu).pipe(
      Match.tag("Some", ({ value }) => [
        h.view
          .style({
            flexDirection: "row",
            alignItems: "flex-start",
            paddingLeft: inset,
            gap: root.view["gap"]
          } as UiNative.ViewStyle)
          .children(
            ...before.map(({ name }) =>
              h.view
                .style({ ...(getTrigger(name).view as UiNative.ViewStyle), height: 0, opacity: 0 })
                .children(h.text.style(getTrigger(name).text as UiNative.TextStyle).children(name))
            ),
            h.view
              .style({ flexGrow: 1 })
              .children(
                MenuPopupNative(h, look, {
                  items: value.items,
                  highlighted: options.highlighted,
                  onPick: options.onPick
                })
              )
          )
      ]),
      Match.orElse(() => [])
    )
  )
}
