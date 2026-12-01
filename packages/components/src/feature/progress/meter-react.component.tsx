import { Meter as BaseMeter } from "@base-ui/react/meter"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ProgressWebRecipe } from "./progress.component.recipe.web.ts"

export const MeterReact = ({
  label,
  valueText,
  className,
  ...root
}: Omit<BaseMeter.Root.Props, "className" | "render" | "children"> & {
  readonly label: ReactNode
  readonly valueText?: string | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: ProgressWebRecipe, props: {} })
  return (
    <BaseMeter.Root
      {...Match.value(valueText).pipe(
        Match.when(undefined, () => ({})),
        Match.orElse((text) => ({ getAriaValueText: () => text }))
      )}
      {...root}
      className={composeClassName({ parts: [classes.root, className] })}
    >
      <div className={classes.header}>
        <BaseMeter.Label className={classes.label}>{label}</BaseMeter.Label>
        <BaseMeter.Value className={classes.value} aria-hidden="true">
          {(formattedValue) => valueText ?? formattedValue}
        </BaseMeter.Value>
      </div>
      <BaseMeter.Track className={classes.track}>
        <BaseMeter.Indicator className={classes.indicator} />
      </BaseMeter.Track>
    </BaseMeter.Root>
  )
}
