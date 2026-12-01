import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { AccordionNativeRecipe } from "./accordion.component.recipe.native.ts"

export const AccordionReactNative = (props: {
  readonly look: Look
  readonly items: ReadonlyArray<{
    readonly value: string
    readonly title: string
    readonly content: string
    readonly disabled?: boolean | undefined
  }>
  readonly value: ReadonlyArray<string>
  readonly onValueChange?: ((value: ReadonlyArray<string>) => void) | undefined
}) => {
  const { root } = getNativeStyles({ recipe: AccordionNativeRecipe, ...props.look })
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      {props.items.map((entry) => {
        const open = props.value.includes(entry.value)
        const disabled = entry.disabled === true
        const { item, header, trigger, icon, panel, content } = getNativeStyles({
          recipe: AccordionNativeRecipe,
          ...props.look,
          states: { open, disabled }
        })
        return (
          <RN.View key={entry.value} style={item.view as RN.ViewStyle}>
            <RN.View style={header.view as RN.ViewStyle}>
              <RN.Pressable
                role="button"
                disabled={disabled}
                onPress={() =>
                  props.onValueChange?.(
                    Match.value(open).pipe(
                      Match.when(true, () => props.value.filter((value) => value !== entry.value)),
                      Match.orElse(() => [...props.value, entry.value])
                    )
                  )
                }
                accessibilityState={{ expanded: open, disabled }}
                style={trigger.view as RN.ViewStyle}
              >
                <RN.Text style={{ ...(trigger.text as RN.TextStyle), flexShrink: 1 }}>{entry.title}</RN.Text>
                <RN.Text style={icon.text as RN.TextStyle}>
                  {Match.value(open).pipe(
                    Match.when(true, () => "−"),
                    Match.orElse(() => "+")
                  )}
                </RN.Text>
              </RN.Pressable>
            </RN.View>
            {Match.value(open).pipe(
              Match.when(true, () => (
                <RN.View style={panel.view as RN.ViewStyle}>
                  <RN.View style={content.view as RN.ViewStyle}>
                    <RN.Text style={content.text as RN.TextStyle}>{entry.content}</RN.Text>
                  </RN.View>
                </RN.View>
              )),
              Match.orElse(() => null)
            )}
          </RN.View>
        )
      })}
    </RN.View>
  )
}
