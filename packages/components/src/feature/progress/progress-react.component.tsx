import { Progress as BaseProgress } from "@base-ui/react/progress"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ProgressWebRecipe } from "./progress.component.recipe.web.ts"

export const ProgressReact = ({
  label,
  valueText,
  className,
  ...root
}: Omit<BaseProgress.Root.Props, "className" | "render" | "children"> & {
  readonly label: ReactNode
  readonly valueText?: string | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: ProgressWebRecipe, props: {} })
  return (
    <BaseProgress.Root
      {...Match.value(valueText).pipe(
        Match.when(undefined, () => ({})),
        Match.orElse((text) => ({ getAriaValueText: () => text }))
      )}
      {...root}
      className={composeClassName({ parts: [classes.root, className] })}
    >
      <div className={classes.header}>
        <BaseProgress.Label className={classes.label}>{label}</BaseProgress.Label>
        <BaseProgress.Value className={classes.value} aria-hidden="true">
          {(formattedValue) => valueText ?? formattedValue}
        </BaseProgress.Value>
      </div>
      <BaseProgress.Track className={classes.track}>
        <BaseProgress.Indicator className={classes.indicator} />
      </BaseProgress.Track>
    </BaseProgress.Root>
  )
}
