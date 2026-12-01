import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { CenterNativeRecipe } from "./center.component.recipe.native.ts"
import { SectionNativeRecipe } from "./section.component.recipe.native.ts"
import { SectionReactNative } from "./section-react-native.component.tsx"

export const CenterReactNative = ({
  look,
  items,
  frame,
  children,
  ...props
}: Recipe.Props<typeof CenterNativeRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<string> | undefined
  readonly frame?: Recipe.Props<typeof SectionNativeRecipe>["surface"]
  readonly children?: ReactNode
}) => {
  const { root } = getNativeStyles({ recipe: CenterNativeRecipe, ...look, props })
  const center = (
    <RN.View style={root.view as RN.ViewStyle}>
      {(items ?? []).map((label, index) => (
        <SectionReactNative key={index} look={look} surface="card" pad="4" items={[label]} />
      ))}
      {children}
    </RN.View>
  )
  return Match.value(frame).pipe(
    Match.when(undefined, () => center),
    Match.orElse((surface) => (
      <RN.View
        style={{
          ...(getNativeStyles({ recipe: SectionNativeRecipe, ...look, props: { surface, pad: "6" } }).root
            .view as RN.ViewStyle),
          alignSelf: "stretch"
        }}
      >
        {center}
      </RN.View>
    ))
  )
}
