import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { NavigationMenuNativeRecipe } from "./navigation-menu.component.recipe.native.ts"

export const NavigationMenuNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof NavigationMenuNativeRecipe> & {
    readonly label: string
    readonly links: ReadonlyArray<{
      readonly href: string
      readonly label: string
      readonly active?: boolean | undefined
    }>
    readonly onNavigate?: ((href: string) => Msg) | undefined
  }
) => {
  const { root, list } = getNativeStyles({ recipe: NavigationMenuNativeRecipe, ...look, props: options })
  return h.view
    .attr("role", "navigation")
    .attr("accessibilityLabel", options.label)
    .style(root.view as UiNative.ViewStyle)
    .children(
      h.view.style({ flexDirection: "row", ...(list.view as UiNative.ViewStyle) }).children(
        ...options.links.map(({ href, label, active }) => {
          const { link } = getNativeStyles({
            recipe: NavigationMenuNativeRecipe,
            ...look,
            props: options,
            states: { active: active === true }
          })
          return Pressable(h, { onPress: options.onNavigate?.(href) })
            .attr("role", "link")
            .prop("accessibilityState", { selected: active === true })
            .style({ ...(link.view as UiNative.ViewStyle), flexDirection: "row" })
            .children(h.text.style(link.text as UiNative.TextStyle).children(label))
        })
      )
    )
}
