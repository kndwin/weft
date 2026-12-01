import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match, Number } from "effect"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import { VirtualListNativeRecipe } from "./virtual-list.component.recipe.native.ts"

const format = (n: number) => n.toLocaleString("en-US")

export const VirtualListReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly count: number
  readonly offset?: number | undefined
  readonly visible?: number | undefined
  readonly item?: string | undefined
}) => {
  const { viewport, list, item } = getNativeStyles({ recipe: VirtualListNativeRecipe, ...props.look, states: {} })
  const visible = Math.min(props.visible ?? 6, props.count)
  const room = Math.max(props.count - visible, 0)
  const offset = Number.clamp(props.offset ?? 0, { minimum: 0, maximum: room })
  const size = Math.max(visible / Math.max(props.count, 1), 0.08)
  const start = Match.value(room).pipe(
    Match.when(0, () => 0),
    Match.orElse((r) => (offset / r) * (1 - size))
  )
  const name = props.item ?? "Row"
  const { height: _height, ...frame } = viewport.view as RN.ViewStyle
  const separator = {
    height: frame.borderWidth,
    marginLeft: (item.view as { readonly paddingInline?: number }).paddingInline ?? 0,
    backgroundColor: frame.borderColor
  } as RN.ViewStyle
  return (
    <RN.View style={{ flexDirection: "column", gap: (list.view as { readonly top?: number }).top ?? 0 }}>
      <RN.View accessibilityLabel={props.label} style={frame}>
        {Array.makeBy(visible, (index) => [
          ...Match.value(index).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [<RN.View key={`separator-${index}`} style={separator} />])
          ),
          <RN.View key={`row-${index}`} style={item.view as RN.ViewStyle}>
            <RN.Text style={{ ...(viewport.text as RN.TextStyle), fontVariant: ["tabular-nums"] }}>
              {`${name} ${format(offset + index + 1)}`}
            </RN.Text>
          </RN.View>
        ]).flat()}
        <RN.View style={list.view as RN.ViewStyle}>
          <RN.View
            style={
              {
                position: "absolute",
                left: 0,
                right: 0,
                top: `${start * 100}%`,
                height: `${size * 100}%`,
                borderRadius: list.view["width"],
                backgroundColor: (list.text as { readonly color?: string }).color
              } as RN.ViewStyle
            }
          />
        </RN.View>
      </RN.View>
      <TextReactNative look={props.look} size="1" tone="muted">
        {`${props.label} ${format(offset + 1)}–${format(offset + visible)} of ${format(props.count)}`}
      </TextReactNative>
    </RN.View>
  )
}
