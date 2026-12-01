import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { SeparatorNativeRecipe } from "./separator.component.recipe.native.ts"

export const SeparatorReactNative = ({
  look,
  items,
  decorative,
  ...props
}: Recipe.Props<typeof SeparatorNativeRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<string> | undefined
  readonly decorative?: boolean | undefined
}) => {
  const { root } = getNativeStyles({ recipe: SeparatorNativeRecipe, ...look, props })
  const vertical = props.orientation === "vertical"
  const { minHeight: _minHeight, ...line } = root.view
  const role = Match.value(decorative).pipe(
    Match.when(true, () => "none" as const),
    Match.orElse(() => "separator" as const)
  )
  const rule = (key: number) => <RN.View key={`rule-${key}`} role={role} style={line as RN.ViewStyle} />
  const list = items ?? []
  return Match.value(list.length).pipe(
    Match.when(0, () => rule(0)),
    Match.orElse(() => (
      <RN.View
        style={{
          flexDirection: Match.value(vertical).pipe(
            Match.when(true, () => "row" as const),
            Match.orElse(() => "column" as const)
          ),
          alignItems: Match.value(vertical).pipe(
            Match.when(true, () => "stretch" as const),
            Match.orElse(() => "flex-start" as const)
          )
        }}
      >
        {list.flatMap((item, index) => [
          ...Match.value(index).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [rule(index)])
          ),
          <RN.Text key={`item-${index}`} style={root.text as RN.TextStyle}>
            {item}
          </RN.Text>
        ])}
      </RN.View>
    ))
  )
}
