import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ToggleNative } from "./toggle-native.component.ts"
import type { ToggleNativeRecipe } from "./toggle.component.recipe.native.ts"
import { ToggleGroupNativeRecipe } from "./toggle-group.component.recipe.native.ts"

export const ToggleGroupNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof ToggleNativeRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly label: string
      readonly disabled?: boolean | undefined
    }>
    readonly value: ReadonlyArray<string>
    readonly orientation?: "horizontal" | "vertical" | undefined
    readonly disabled?: boolean | undefined
    readonly onToggle?: ((value: string) => Msg) | undefined
  }
) => {
  const vertical = options.orientation === "vertical"
  const { root } = getNativeStyles({
    recipe: ToggleGroupNativeRecipe,
    ...look,
    states: { vertical, disabled: options.disabled === true }
  })
  return h.view
    .attr("accessibilityLabel", options.label)
    .style({
      ...(root.view as UiNative.ViewStyle),
      alignSelf: "flex-start",
      flexDirection: Match.value(vertical).pipe(
        Match.when(true, () => "column" as const),
        Match.orElse(() => "row" as const)
      )
    })
    .children(
      ...options.items.map((entry) =>
        ToggleNative(h, look, {
          size: options.size,
          label: entry.label,
          pressed: options.value.includes(entry.value),
          disabled: options.disabled === true || entry.disabled === true,
          onToggle: options.onToggle?.(entry.value)
        })
      )
    )
}
