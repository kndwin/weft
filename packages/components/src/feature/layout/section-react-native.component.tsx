import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import { SectionNativeRecipe } from "./section.component.recipe.native.ts"

export const SectionReactNative = ({
  look,
  title,
  description,
  items,
  children,
  ...props
}: Recipe.Props<typeof SectionNativeRecipe> & {
  readonly look: Look
  readonly title?: string | undefined
  readonly description?: string | undefined
  readonly items?: ReadonlyArray<string> | undefined
  readonly children?: ReactNode
}) => {
  const { root } = getNativeStyles({ recipe: SectionNativeRecipe, ...look, props })
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      {[title ?? []].flat().map((text) => (
        <TextReactNative key="title" look={look} weight="semibold">
          {text}
        </TextReactNative>
      ))}
      {[description ?? []].flat().map((text) => (
        <TextReactNative key="description" look={look} size="1" tone="muted">
          {text}
        </TextReactNative>
      ))}
      {(items ?? []).map((item, index) => (
        <TextReactNative key={index} look={look}>
          {item}
        </TextReactNative>
      ))}
      {children}
    </RN.View>
  )
}
