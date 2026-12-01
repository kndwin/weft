import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match, Number } from "effect"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import { ScrollAreaNativeRecipe } from "./scroll-area.component.recipe.native.ts"

export const ScrollAreaReactNative = (props: {
  readonly look: Look
  readonly rows: ReadonlyArray<string>
  readonly label?: string | undefined
  readonly total?: number | undefined
  readonly offset?: number | undefined
  readonly scrolling?: boolean | undefined
}) => {
  const { root, viewport, content, scrollbar, thumb } = getNativeStyles({
    recipe: ScrollAreaNativeRecipe,
    ...props.look,
    states: { scrolling: props.scrolling === true }
  })
  const visible = props.rows.length
  const total = Math.max(props.total ?? visible, visible)
  const room = Math.max(total - visible, 0)
  const offset = Number.clamp(props.offset ?? 0, { minimum: 0, maximum: room })
  const size = visible / Math.max(total, 1)
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => (offset / r) * (1 - size))
  )
  const { height: _height, ...frame } = root.view as RN.ViewStyle
  const { height: _viewportHeight, ...port } = viewport.view as RN.ViewStyle
  return (
    <RN.View accessibilityLabel={props.label ?? ""} style={frame}>
      <RN.View style={port}>
        <RN.View style={content.view as RN.ViewStyle}>
          {props.rows.map((row, index) => (
            <TextReactNative key={index} look={props.look} size="2" truncate>
              {row}
            </TextReactNative>
          ))}
        </RN.View>
      </RN.View>
      <RN.View style={scrollbar.view as RN.ViewStyle}>
        <RN.View
          style={
            {
              ...(thumb.view as RN.ViewStyle),
              top: `${start * 100}%`,
              height: `${size * 100}%`,
              left: 0,
              right: 0
            } as RN.ViewStyle
          }
        />
      </RN.View>
    </RN.View>
  )
}
