import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { ButtonNativeRecipe } from "./button.component.recipe.native.ts"

export type ButtonNativeOptions<Msg> = Recipe.Props<typeof ButtonNativeRecipe> & {
  readonly label: string
  readonly onPress?: Msg | undefined
  readonly disabled?: boolean
  readonly pressed?: boolean
}

export const ButtonNative = <Msg>(h: UiNative.H<Msg>, look: Look, options: ButtonNativeOptions<Msg>) => {
  const getRoot = (active: boolean) =>
    getNativeStyles({
      recipe: ButtonNativeRecipe,
      ...look,
      props: options,
      states: { disabled: options.disabled === true, pressed: options.pressed === true, active }
    }).root
  const rest = getRoot(false)
  const down = getRoot(true)
  return Pressable(h, {
    onPress: options.onPress,
    props: { disabled: options.disabled, pressedStyle: down.view as UiNative.ViewStyle }
  })
    .attr("role", "button")
    .attr("accessibilityLabel", options.label)
    .style(rest.view as UiNative.ViewStyle)
    .children(h.text.style(rest.text as UiNative.TextStyle).children(options.label))
}
