import type * as Recipe from "@weft/design-system/recipe"
import { getRecipeClasses } from "@weft/engine-html-css/classes"
import { Avatar as KitAvatar } from "@effect/ui-kit/Avatar"
import type { Html } from "@effect/ui/html"
import type { Child } from "@effect/ui/View"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarWebRecipe } from "./avatar.component.recipe.web.ts"
import type { AvatarOptions } from "./avatar.schema.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"
import { Match } from "effect"

export type AvatarProps = Recipe.Props<typeof AvatarWebRecipe>

export const Avatar = <Msg>(h: Html.H<Msg>, options: AvatarOptions & AvatarProps): Child<Msg> => {
  const classes = getRecipeClasses({
    recipe: AvatarWebRecipe,
    props: {
      ...options,
      hue: options.hue ?? getByName({ name: options.name, values: HueSchema.literals })
    }
  })
  return KitAvatar(h, {
    ...Match.value(options.key === undefined).pipe(
      Match.when(true, () => ({})),
      Match.orElse(() => ({ key: options.key }))
    ),
    props: { src: options.src, fallbackDelay: options.fallbackDelay },
    view: (avatar) =>
      avatar
        .root(h.span.class(classes.root, options.class).attr("data-status", avatar.imageLoadingStatus))
        .children(
          avatar.image(h.img.class(classes.image).attr("alt", options.name)),
          avatar
            .fallback(h.span.class(classes.fallback).attr("aria-label", options.name))
            ?.children(mapNameToInitials({ name: options.name }))
        )
  })
}
