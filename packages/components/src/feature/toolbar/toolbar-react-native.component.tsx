import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ButtonReactNative } from "../../platform/button/button-react-native.component.tsx"
import { ToolbarNativeRecipe } from "./toolbar.component.recipe.native.ts"

export const ToolbarReactNative = (props: {
  readonly look: Look
  readonly label?: string | undefined
  readonly items: ReadonlyArray<
    | {
        readonly value: string
        readonly label: string
        readonly glyph?: string | undefined
        readonly pressed?: boolean | undefined
        readonly disabled?: boolean | undefined
      }
    | "separator"
  >
  readonly onPress?: ((value: string) => void) | undefined
}) => {
  const { root, separator } = getNativeStyles({ recipe: ToolbarNativeRecipe, ...props.look })
  return (
    <RN.View
      role="toolbar"
      accessibilityLabel={props.label ?? ""}
      style={{ ...(root.view as RN.ViewStyle), flexDirection: "row", alignSelf: "flex-start" }}
    >
      {props.items.map((entry, index) =>
        Match.value(entry).pipe(
          Match.when("separator", () => <RN.View key={index} style={separator.view as RN.ViewStyle} />),
          Match.orElse((item) => (
            <ButtonReactNative
              key={index}
              look={props.look}
              tone="ghost"
              size="1"
              label={item.glyph ?? item.label}
              pressed={item.pressed === true}
              disabled={item.disabled === true}
              onPress={() => props.onPress?.(item.value)}
            />
          ))
        )
      )}
    </RN.View>
  )
}
