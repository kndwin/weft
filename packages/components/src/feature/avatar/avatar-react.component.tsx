import { Avatar as BaseAvatar } from "@base-ui/react/avatar"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarWebRecipe } from "./avatar.component.recipe.web.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"

export const AvatarReact = ({
  name,
  src,
  fallbackDelay,
  size,
  shape,
  hue,
  className,
  ...root
}: Omit<BaseAvatar.Root.Props, "className" | "render" | "children"> &
  Recipe.Props<typeof AvatarWebRecipe> & {
    readonly name: string
    readonly src?: string | undefined
    readonly fallbackDelay?: number | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({
    recipe: AvatarWebRecipe,
    props: { size, shape, hue: hue ?? getByName({ name, values: HueSchema.literals }) }
  })
  return (
    <BaseAvatar.Root
      {...root}
      className={composeClassName({ parts: [classes.root, className] })}
      render={(props, state) => <span {...props} data-status={state.imageLoadingStatus} />}
    >
      <BaseAvatar.Image className={classes.image} src={src} alt={name} />
      <BaseAvatar.Fallback className={classes.fallback} aria-label={name} delay={fallbackDelay}>
        {mapNameToInitials({ name })}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  )
}
