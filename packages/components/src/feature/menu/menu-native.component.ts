import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ButtonNative } from "../../platform/button/button-native.component.ts"
import { MenuNativeRecipe } from "./menu.component.recipe.native.ts"

export const MenuPopupNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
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
    readonly highlighted?: string | undefined
    readonly onPick?: ((value: string) => Msg) | undefined
  }
) => {
  const { positioner, popup, separator, dangerItem } = getNativeStyles({ recipe: MenuNativeRecipe, ...look })
  const muted = getNativeStyles({ recipe: MenuNativeRecipe, ...look, states: { disabled: true } }).item
  return h.view.style({ ...(positioner.view as UiNative.ViewStyle), alignSelf: "stretch" }).children(
    h.view
      .attr("role", "menu")
      .style(popup.view as UiNative.ViewStyle)
      .children(
        ...options.items.map((entry) =>
          Match.value(entry).pipe(
            Match.when("separator", () => h.view.style(separator.view as UiNative.ViewStyle)),
            Match.orElse(({ value, label, shortcut, disabled, danger }) => {
              const item = getNativeStyles({
                recipe: MenuNativeRecipe,
                ...look,
                states: { highlighted: options.highlighted === value, disabled: disabled === true }
              }).item
              const text = {
                ...popup.text,
                ...item.text,
                ...Match.value(danger).pipe(
                  Match.when(true, () => dangerItem.text),
                  Match.orElse(() => ({}))
                )
              }
              return Pressable(h, {
                onPress: options.onPick?.(value),
                props: { disabled: disabled === true }
              })
                .attr("role", "menuitem")
                .prop("accessibilityState", { disabled: disabled === true, selected: options.highlighted === value })
                .style({
                  ...(item.view as UiNative.ViewStyle),
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: item.view["paddingInline"]
                } as UiNative.ViewStyle)
                .children(
                  h.text.style(text as UiNative.TextStyle).children(label),
                  h.text
                    .style({ ...text, opacity: muted.view["opacity"] } as UiNative.TextStyle)
                    .children(shortcut ?? "")
                )
            })
          )
        )
      )
  )
}

export const MenuNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly open?: boolean | undefined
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
    readonly highlighted?: string | undefined
    readonly onToggle?: Msg | undefined
    readonly onPick?: ((value: string) => Msg) | undefined
  }
) =>
  h.view.style({ flexDirection: "column", alignItems: "stretch" }).children(
    h.view
      .style({ flexDirection: "row" })
      .children(ButtonNative(h, look, { tone: "neutral", label: `${options.trigger} ▾`, onPress: options.onToggle })),
    ...Match.value(options.open !== false).pipe(
      Match.when(true, () => [
        MenuPopupNative(h, look, { items: options.items, highlighted: options.highlighted, onPick: options.onPick })
      ]),
      Match.orElse(() => [])
    )
  )
