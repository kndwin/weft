import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ContextMenuNativeRecipe } from "./context-menu.component.recipe.native.ts"
import { MenuPopupReactNative, type MenuReactNativeItem } from "./menu-react-native.component.tsx"

export const ContextMenuReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly open?: boolean | undefined
  readonly items: ReadonlyArray<MenuReactNativeItem>
  readonly highlighted?: string | undefined
  readonly onSelect?: ((value: string) => void) | undefined
}) => {
  const open = props.open !== false
  const { area } = getNativeStyles({ recipe: ContextMenuNativeRecipe, ...props.look, states: { open } })
  return (
    <RN.View style={{ flexDirection: "column", alignItems: "stretch" }}>
      <RN.View
        accessibilityHint="Long-press for actions"
        style={{ ...(area.view as RN.ViewStyle), flexDirection: "row" }}
      >
        <RN.Text style={area.text as RN.TextStyle}>{props.label}</RN.Text>
      </RN.View>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <RN.View style={{ paddingLeft: area.view["paddingInline"] ?? area.view["padding"] } as RN.ViewStyle}>
            <MenuPopupReactNative
              look={props.look}
              items={props.items}
              highlighted={props.highlighted}
              onSelect={props.onSelect}
            />
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
