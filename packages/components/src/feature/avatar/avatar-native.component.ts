import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/Recipe"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { Match } from "effect"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarNativeRecipe } from "./avatar.component.recipe.native.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"

export const AvatarNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof AvatarNativeRecipe> & { readonly name: string; readonly src?: string | undefined }
) => {
  const { root, image, fallback } = getNativeStyles({
    recipe: AvatarNativeRecipe,
    ...look,
    props: { ...options, hue: options.hue ?? getByName({ name: options.name, values: HueSchema.literals }) },
    states: { loaded: options.src !== undefined }
  })
  return h.view
    .attr("role", "img")
    .attr("accessibilityLabel", options.name)
    .style(root.view as UiNative.ViewStyle)
    .children(
      Match.value(options.src).pipe(
        Match.when(undefined, () =>
          h.text
            .style({ ...(root.text as UiNative.TextStyle), ...(fallback.text as UiNative.TextStyle) })
            .children(mapNameToInitials({ name: options.name }))
        ),
        Match.orElse((uri) =>
          (h as UiNative.H<Msg> & { readonly image: UiNative.H<Msg>["view"] }).image
            .prop("source", { uri })
            .style({ ...(image.view as UiNative.ViewStyle) } as UiNative.ImageStyle)
        )
      )
    )
}
