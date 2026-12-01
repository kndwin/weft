import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarNativeRecipe } from "./avatar.component.recipe.native.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"

export const AvatarReactNative = ({
  look,
  name,
  src,
  ...props
}: Recipe.Props<typeof AvatarNativeRecipe> & {
  readonly look: Look
  readonly name: string
  readonly src?: string | undefined
}) => {
  const { root, image, fallback } = getNativeStyles({
    recipe: AvatarNativeRecipe,
    ...look,
    props: { ...props, hue: props.hue ?? getByName({ name, values: HueSchema.literals }) },
    states: { loaded: src !== undefined }
  })
  return (
    <RN.View role="img" accessibilityLabel={name} style={root.view as RN.ViewStyle}>
      {Match.value(src).pipe(
        Match.when(undefined, () => (
          <RN.Text style={{ ...(root.text as RN.TextStyle), ...(fallback.text as RN.TextStyle) }}>
            {mapNameToInitials({ name })}
          </RN.Text>
        )),
        Match.orElse((uri) => <RN.Image source={{ uri }} style={image.view as RN.ImageStyle} />)
      )}
    </RN.View>
  )
}
