import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import {
  LayoutContentNativeRecipe,
  LayoutFooterNativeRecipe,
  LayoutHeaderNativeRecipe,
  LayoutNativeRecipe,
  LayoutPanelNativeRecipe
} from "./layout.component.recipe.native.ts"

const Region = (props: {
  readonly slot: ReactNode
  readonly view: RN.ViewStyle
  readonly text: (label: string) => ReactNode
}) =>
  Match.value(props.slot).pipe(
    Match.when(
      (slot: ReactNode) =>
        slot === undefined || slot === null || slot === "" || (Array.isArray(slot) && slot.length === 0),
      () => null
    ),
    Match.when(Match.string, (label) => <RN.View style={props.view}>{props.text(label)}</RN.View>),
    Match.orElse((children) => <RN.View style={props.view}>{children}</RN.View>)
  )

export const LayoutReactNative = (props: {
  readonly look: Look
  readonly header?: ReactNode
  readonly start?: ReactNode
  readonly content?: ReactNode
  readonly end?: ReactNode
  readonly footer?: ReactNode
}) => {
  const look = props.look
  const root = getNativeStyles({ recipe: LayoutNativeRecipe, ...look }).root
  const header = getNativeStyles({ recipe: LayoutHeaderNativeRecipe, ...look }).root
  const content = getNativeStyles({ recipe: LayoutContentNativeRecipe, ...look }).root
  const footer = getNativeStyles({ recipe: LayoutFooterNativeRecipe, ...look }).root
  const getPanel = (side: "start" | "end") =>
    getNativeStyles({ recipe: LayoutPanelNativeRecipe, ...look, props: { side } }).root
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      <Region
        slot={props.header}
        view={header.view as RN.ViewStyle}
        text={(label) => (
          <TextReactNative look={look} weight="semibold">
            {label}
          </TextReactNative>
        )}
      />
      <Region
        slot={props.start}
        view={getPanel("start").view as RN.ViewStyle}
        text={(label) => (
          <TextReactNative look={look} tone="muted">
            {label}
          </TextReactNative>
        )}
      />
      <Region
        slot={props.content ?? " "}
        view={content.view as RN.ViewStyle}
        text={(label) => <TextReactNative look={look}>{label}</TextReactNative>}
      />
      <Region
        slot={props.end}
        view={getPanel("end").view as RN.ViewStyle}
        text={(label) => (
          <TextReactNative look={look} tone="muted">
            {label}
          </TextReactNative>
        )}
      />
      <Region
        slot={props.footer}
        view={footer.view as RN.ViewStyle}
        text={(label) => (
          <TextReactNative look={look} size="1" tone="muted">
            {label}
          </TextReactNative>
        )}
      />
    </RN.View>
  )
}
