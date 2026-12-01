import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import * as RN from "react-native"
import { ToggleNativeRecipe } from "./toggle.component.recipe.native.ts"

export const ToggleReactNative = ({
  look,
  label,
  pressed,
  disabled,
  onPressedChange,
  ...props
}: Recipe.Props<typeof ToggleNativeRecipe> & {
  readonly look: Look
  readonly label: string
  readonly pressed: boolean
  readonly disabled?: boolean | undefined
  readonly onPressedChange?: ((pressed: boolean) => void) | undefined
}) => {
  const { root } = getNativeStyles({
    recipe: ToggleNativeRecipe,
    ...look,
    props,
    states: { pressed, disabled: disabled === true }
  })
  return (
    <RN.Pressable
      role="button"
      accessibilityLabel={label}
      disabled={disabled === true}
      onPress={() => onPressedChange?.(!pressed)}
      accessibilityState={{ selected: pressed, disabled: disabled === true }}
      style={{ ...(root.view as RN.ViewStyle), flexDirection: "row", alignSelf: "flex-start" }}
    >
      <RN.Text style={root.text as RN.TextStyle}>{label}</RN.Text>
    </RN.Pressable>
  )
}
