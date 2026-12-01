import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { CollapsibleNativeRecipe } from "./collapsible.component.recipe.native.ts"

export const CollapsibleReactNative = ({
  look,
  open,
  trigger: label,
  content,
  children,
  disabled,
  onOpenChange,
  ...props
}: Recipe.Props<typeof CollapsibleNativeRecipe> & {
  readonly look: Look
  readonly open: boolean
  readonly trigger: string
  readonly content?: string | undefined
  readonly children?: ReactNode
  readonly disabled?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}) => {
  const { root, trigger, icon, panel } = getNativeStyles({
    recipe: CollapsibleNativeRecipe,
    ...look,
    props,
    states: { open, disabled: disabled === true }
  })
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      <RN.Pressable
        role="button"
        disabled={disabled === true}
        onPress={() => onOpenChange?.(!open)}
        accessibilityState={{ expanded: open, disabled: disabled === true }}
        style={trigger.view as RN.ViewStyle}
      >
        <RN.Text style={{ ...(trigger.text as RN.TextStyle), flexShrink: 1 }}>{label}</RN.Text>
        <RN.Text style={icon.text as RN.TextStyle}>
          {Match.value(open).pipe(
            Match.when(true, () => "−"),
            Match.orElse(() => "+")
          )}
        </RN.Text>
      </RN.Pressable>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <RN.View style={panel.view as RN.ViewStyle}>
            {[content ?? []].flat().map((text) => (
              <RN.Text key="content" style={panel.text as RN.TextStyle}>
                {text}
              </RN.Text>
            ))}
            {children}
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}
