import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { DeviceFrameWebRecipe } from "./device-frame.component.recipe.web.ts"

export const DeviceFrameReact = ({
  label,
  caption,
  address,
  children,
  className,
  ...props
}: Recipe.Props<typeof DeviceFrameWebRecipe> & {
  readonly label: string
  readonly caption?: ReactNode
  readonly address?: string | undefined
  readonly children?: ReactNode
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: DeviceFrameWebRecipe, props })
  const time = Match.value(props.device).pipe(
    Match.when("android", () => "12:30"),
    Match.orElse(() => "9:41")
  )
  return (
    <figure className={composeClassName({ parts: [classes.root, className] })}>
      <div className={classes.frame} role="group" aria-label={label}>
        <div className={classes.chrome} aria-hidden="true">
          <span className={classes.dot} />
          <span className={classes.dot} />
          <span className={classes.dot} />
          {Match.value(address).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <span className={classes.address}>{text}</span>)
          )}
        </div>
        <span className={classes.notch} aria-hidden="true" />
        <div className={classes.status} aria-hidden="true">
          <span>{time}</span>
          <span>●●● ▮</span>
        </div>
        <div className={classes.screen}>{children}</div>
        <span className={classes.bar} aria-hidden="true" />
      </div>
      {Match.value(caption).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <figcaption className={classes.caption}>{text}</figcaption>)
      )}
    </figure>
  )
}
