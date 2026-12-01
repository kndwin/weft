import { Slider as BaseSlider } from "@base-ui/react/slider"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { SliderWebRecipe } from "./slider.component.recipe.web.ts"

export const SliderReact = ({
  label,
  className,
  ...root
}: Omit<BaseSlider.Root.Props<number>, "className" | "render" | "children"> & {
  readonly label: string
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: SliderWebRecipe, props: {} })
  return (
    <BaseSlider.Root {...root} className={composeClassName({ parts: [classes.root, className] })}>
      <BaseSlider.Control className={classes.control}>
        <BaseSlider.Track className={classes.track}>
          <BaseSlider.Indicator className={classes.indicator} />
          <BaseSlider.Thumb className={classes.thumb} style={{ translate: "none" }} aria-label={label} />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}
