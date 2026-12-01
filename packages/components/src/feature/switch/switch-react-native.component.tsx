import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { SwitchNativeRecipe } from "./switch.component.recipe.native.ts"

export const SwitchReactNative = (props: {
  readonly look: Look
  readonly checked: boolean
  readonly label?: string | undefined
  readonly disabled?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
}) => {
  const disabled = props.disabled === true
  const { root, track, thumb } = getNativeStyles({
    recipe: SwitchNativeRecipe,
    ...props.look,
    states: { checked: props.checked, disabled }
  })
  return (
    <RN.Pressable
      role="switch"
      disabled={disabled}
      onPress={() => props.onCheckedChange?.(!props.checked)}
      accessibilityState={{ checked: props.checked, disabled }}
      style={{ ...(root.view as RN.ViewStyle), flexDirection: "row" }}
    >
      <RN.View
        style={{
          ...(track.view as RN.ViewStyle),
          flexDirection: "row",
          justifyContent: Match.value(props.checked).pipe(
            Match.when(true, () => "flex-end" as const),
            Match.orElse(() => "flex-start" as const)
          )
        }}
      >
        <RN.View style={thumb.view as RN.ViewStyle} />
      </RN.View>
      <RN.Text style={root.text as RN.TextStyle}>{props.label ?? ""}</RN.Text>
    </RN.Pressable>
  )
}
