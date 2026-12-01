import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { CheckboxNativeRecipe } from "./checkbox.component.recipe.native.ts"

export const CheckboxReactNative = (props: {
  readonly look: Look
  readonly checked: boolean
  readonly label?: string | undefined
  readonly indeterminate?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
}) => {
  const indeterminate = props.indeterminate === true
  const checked = props.checked && !indeterminate
  const disabled = props.disabled === true
  const { root, box, indicator } = getNativeStyles({
    recipe: CheckboxNativeRecipe,
    ...props.look,
    states: { checked, indeterminate, disabled }
  })
  const mark = Match.value({ checked, indeterminate }).pipe(
    Match.when({ indeterminate: true }, () => ["−"]),
    Match.when({ checked: true }, () => ["✓"]),
    Match.orElse((): ReadonlyArray<string> => [])
  )
  return (
    <RN.Pressable
      role="checkbox"
      disabled={disabled}
      onPress={() => props.onCheckedChange?.(!checked)}
      accessibilityState={{
        checked: Match.value(indeterminate).pipe(
          Match.when(true, () => "mixed" as const),
          Match.orElse(() => checked)
        ),
        disabled
      }}
      style={{ ...(root.view as RN.ViewStyle), flexDirection: "row" }}
    >
      <RN.View style={box.view as RN.ViewStyle}>
        {mark.map((glyph) => (
          <RN.Text key={glyph} style={{ ...box.text, ...indicator.text } as RN.TextStyle}>
            {glyph}
          </RN.Text>
        ))}
      </RN.View>
      <RN.Text style={root.text as RN.TextStyle}>{props.label ?? ""}</RN.Text>
    </RN.Pressable>
  )
}
