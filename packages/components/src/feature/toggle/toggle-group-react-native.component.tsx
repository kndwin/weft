import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import type { ToggleNativeRecipe } from "./toggle.component.recipe.native.ts"
import { ToggleGroupNativeRecipe } from "./toggle-group.component.recipe.native.ts"
import { ToggleReactNative } from "./toggle-react-native.component.tsx"

export const ToggleGroupReactNative = (
  props: Recipe.Props<typeof ToggleNativeRecipe> & {
    readonly look: Look
    readonly label: string
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly label: string
      readonly disabled?: boolean | undefined
    }>
    readonly value: ReadonlyArray<string>
    readonly orientation?: "horizontal" | "vertical" | undefined
    readonly disabled?: boolean | undefined
    readonly onValueChange?: ((value: ReadonlyArray<string>) => void) | undefined
  }
) => {
  const vertical = props.orientation === "vertical"
  const { root } = getNativeStyles({
    recipe: ToggleGroupNativeRecipe,
    ...props.look,
    states: { vertical, disabled: props.disabled === true }
  })
  return (
    <RN.View
      accessibilityLabel={props.label}
      style={{
        ...(root.view as RN.ViewStyle),
        alignSelf: "flex-start",
        flexDirection: Match.value(vertical).pipe(
          Match.when(true, () => "column" as const),
          Match.orElse(() => "row" as const)
        )
      }}
    >
      {props.items.map((entry) => (
        <ToggleReactNative
          key={entry.value}
          look={props.look}
          size={props.size}
          label={entry.label}
          pressed={props.value.includes(entry.value)}
          disabled={props.disabled === true || entry.disabled === true}
          onPressedChange={(pressed) =>
            props.onValueChange?.(
              Match.value(pressed).pipe(
                Match.when(true, () => [...props.value, entry.value]),
                Match.orElse(() => props.value.filter((value) => value !== entry.value))
              )
            )
          }
        />
      ))}
    </RN.View>
  )
}
