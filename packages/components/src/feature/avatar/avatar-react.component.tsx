import { Avatar as BaseAvatar } from "@base-ui/react/avatar"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarWebRecipe } from "./avatar.component.recipe.web.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"

const Root = ReactStyle.make(AvatarWebRecipe)(BaseAvatar.Root)
const Image = ReactStyle.make(AvatarWebRecipe, { slot: "image" })(BaseAvatar.Image)
const Fallback = ReactStyle.make(AvatarWebRecipe, { slot: "fallback" })(BaseAvatar.Fallback)

export const AvatarReact = ({
  name,
  src,
  fallbackDelay,
  size,
  shape,
  hue,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly name: string
  readonly src?: string | undefined
  readonly fallbackDelay?: number | undefined
}) => {
  const variants = { size, shape, hue: hue ?? getByName({ name, values: HueSchema.literals }) }
  return (
    <Root {...root} {...variants} render={(props, state) => <span {...props} data-status={state.imageLoadingStatus} />}>
      <Image {...variants} src={src} alt={name} />
      <Fallback {...variants} aria-label={name} delay={fallbackDelay}>
        {mapNameToInitials({ name })}
      </Fallback>
    </Root>
  )
}
