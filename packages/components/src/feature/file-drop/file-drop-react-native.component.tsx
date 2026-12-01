import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { FileDropNativeRecipe } from "./file-drop.component.recipe.native.ts"

export const FileDropReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly trigger?: string | undefined
  readonly hint?: string | undefined
  readonly over?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly files?: ReadonlyArray<{ readonly name: string; readonly size?: string | undefined }> | undefined
  readonly onPress?: (() => void) | undefined
}) => {
  const disabled = props.disabled === true
  const getStyles = (hover: boolean) =>
    getNativeStyles({
      recipe: FileDropNativeRecipe,
      ...props.look,
      states: { over: props.over === true, disabled, hover }
    })
  const { root, label, trigger, hint } = getStyles(false)
  const down = getStyles(true).trigger
  const side = Match.value(trigger.view["height"]).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => 32)
  )
  return (
    <RN.View style={{ flexDirection: "column", gap: (root.view as { readonly gap?: number }).gap ?? 0 }}>
      <RN.View accessibilityLabel={props.label} accessibilityState={{ disabled }} style={root.view as RN.ViewStyle}>
        <RN.View
          style={
            {
              width: side,
              height: side,
              borderRadius: side / 2,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: Match.value(props.over === true).pipe(
                Match.when(true, () => trigger.view["backgroundColor"]),
                Match.orElse(() => down.view["backgroundColor"])
              )
            } as RN.ViewStyle
          }
        >
          <RN.Text style={label.text as RN.TextStyle}>↑</RN.Text>
        </RN.View>
        <RN.Text style={label.text as RN.TextStyle}>{props.label}</RN.Text>
        <RN.Pressable
          role="button"
          disabled={disabled}
          onPress={props.onPress}
          style={(state) =>
            Match.value(state.pressed).pipe(
              Match.when(true, () => down.view as RN.ViewStyle),
              Match.orElse(() => trigger.view as RN.ViewStyle)
            )
          }
        >
          <RN.Text style={trigger.text as RN.TextStyle}>{props.trigger ?? "Choose files"}</RN.Text>
        </RN.Pressable>
        <RN.Text style={hint.text as RN.TextStyle}>{props.hint ?? "or drop them here"}</RN.Text>
      </RN.View>
      {(props.files ?? []).map((file, index) => (
        <RN.View key={index} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <RN.Text style={{ ...(trigger.text as RN.TextStyle), fontWeight: "400" }}>{file.name}</RN.Text>
          <RN.Text style={hint.text as RN.TextStyle}>{file.size ?? ""}</RN.Text>
        </RN.View>
      ))}
    </RN.View>
  )
}
