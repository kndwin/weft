import { Slider as BaseSlider } from "@base-ui/react/slider"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { SliderWebRecipe } from "./slider.component.recipe.web.ts"

const Root = ReactStyle.make(SliderWebRecipe)(BaseSlider.Root<number>)
const Control = ReactStyle.make(SliderWebRecipe, { slot: "control" })(BaseSlider.Control)
const Track = ReactStyle.make(SliderWebRecipe, { slot: "track" })(BaseSlider.Track)
const Indicator = ReactStyle.make(SliderWebRecipe, { slot: "indicator" })(BaseSlider.Indicator)
const Thumb = ReactStyle.make(SliderWebRecipe, { slot: "thumb" })(BaseSlider.Thumb)

export const SliderReact = ({
  label,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly label: string
}) => (
  <Root {...root}>
    <Control>
      <Track>
        <Indicator />
        <Thumb style={{ translate: "none" }} aria-label={label} />
      </Track>
    </Control>
  </Root>
)
