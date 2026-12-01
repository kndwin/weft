import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ButtonNativeRecipe } from "./button.component.recipe.native.ts"

export type ButtonReactNativeProps = Recipe.Props<typeof ButtonNativeRecipe> & {
  readonly look: Look
  readonly label: string
  readonly accessibilityLabel?: string | undefined
  readonly onPress?: (() => void) | undefined
  readonly disabled?: boolean | undefined
  readonly pressed?: boolean | undefined
}

export const ButtonReactNative = ({
  look,
  label,
  accessibilityLabel,
  onPress,
  disabled,
  pressed,
  ...props
}: ButtonReactNativeProps) => {
  const getRoot = (active: boolean) =>
    getNativeStyles({
      recipe: ButtonNativeRecipe,
      ...look,
      props,
      states: { disabled: disabled === true, pressed: pressed === true, active }
    }).root
  const rest = getRoot(false)
  const down = getRoot(true)
  return (
    <RN.Pressable
      role="button"
      accessibilityLabel={accessibilityLabel ?? label}
      disabled={disabled === true}
      onPress={onPress}
      style={(state) =>
        Match.value(state.pressed).pipe(
          Match.when(true, () => down.view as RN.ViewStyle),
          Match.orElse(() => rest.view as RN.ViewStyle)
        )
      }
    >
      <RN.Text style={rest.text as RN.TextStyle}>{label}</RN.Text>
    </RN.Pressable>
  )
}
