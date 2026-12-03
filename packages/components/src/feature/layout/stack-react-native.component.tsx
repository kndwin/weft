import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { SectionReactNative } from "./section-react-native.component.tsx"
import { StackItemNativeRecipe, StackNativeRecipe } from "./stack.component.recipe.native.ts"

export const StackReactNative = ({
  look,
  items,
  children,
  ...props
}: Recipe.Props<typeof StackNativeRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<string> | undefined
  readonly children?: ReactNode
}) => {
  const { root } = getNativeStyles({ recipe: StackNativeRecipe, ...look, props })
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      {(items ?? []).map((label, index) => (
        <SectionReactNative key={index} look={look} surface="muted" pad="3" items={[label]} />
      ))}
      {children}
    </RN.View>
  )
}

export type StackReactNativeProps = Omit<Recipe.Props<typeof StackNativeRecipe>, "direction"> & {
  readonly look: Look
  readonly children?: ReactNode
}

export const HStackReactNative = (props: StackReactNativeProps) => (
  <StackReactNative align="center" {...props} direction="row" />
)

export const VStackReactNative = (props: StackReactNativeProps) => <StackReactNative {...props} direction="column" />

export const StackItemReactNative = ({
  look,
  children,
  ...props
}: Recipe.Props<typeof StackItemNativeRecipe> & { readonly look: Look; readonly children?: ReactNode }) => {
  const { root } = getNativeStyles({ recipe: StackItemNativeRecipe, ...look, props })
  return <RN.View style={root.view as RN.ViewStyle}>{children}</RN.View>
}
