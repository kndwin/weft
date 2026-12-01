import { Switch as BaseSwitch } from "@base-ui/react/switch"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { SwitchWebRecipe } from "./switch.component.recipe.web.ts"

export const SwitchReact = ({
  label,
  className,
  ...root
}: Omit<BaseSwitch.Root.Props, "className" | "render" | "children"> & {
  readonly label?: ReactNode
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: SwitchWebRecipe, props: {} })
  return (
    <label className={composeClassName({ parts: [classes.root, className] })}>
      <BaseSwitch.Root {...root} className={classes.track}>
        <BaseSwitch.Thumb className={classes.thumb} />
      </BaseSwitch.Root>
      {label}
    </label>
  )
}
