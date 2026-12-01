import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import * as RN from "react-native"
import { NavigationMenuNativeRecipe } from "./navigation-menu.component.recipe.native.ts"

export const NavigationMenuReactNative = ({
  look,
  label,
  links,
  onNavigate,
  ...props
}: Recipe.Props<typeof NavigationMenuNativeRecipe> & {
  readonly look: Look
  readonly label: string
  readonly links: ReadonlyArray<{
    readonly href: string
    readonly label: string
    readonly active?: boolean | undefined
  }>
  readonly onNavigate?: ((href: string) => void) | undefined
}) => {
  const { root, list } = getNativeStyles({ recipe: NavigationMenuNativeRecipe, ...look, props })
  return (
    <RN.View role="navigation" accessibilityLabel={label} style={root.view as RN.ViewStyle}>
      <RN.View style={{ flexDirection: "row", ...(list.view as RN.ViewStyle) }}>
        {links.map((entry) => {
          const { link } = getNativeStyles({
            recipe: NavigationMenuNativeRecipe,
            ...look,
            props,
            states: { active: entry.active === true }
          })
          return (
            <RN.Pressable
              key={entry.href}
              role="link"
              onPress={() => onNavigate?.(entry.href)}
              accessibilityState={{ selected: entry.active === true }}
              style={{ ...(link.view as RN.ViewStyle), flexDirection: "row" }}
            >
              <RN.Text style={link.text as RN.TextStyle}>{entry.label}</RN.Text>
            </RN.Pressable>
          )
        })}
      </RN.View>
    </RN.View>
  )
}
