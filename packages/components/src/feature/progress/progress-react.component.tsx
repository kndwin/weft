import { Progress as BaseProgress } from "@base-ui/react/progress"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ProgressWebRecipe } from "./progress.component.recipe.web.ts"

const Root = ReactStyle.make(ProgressWebRecipe)(BaseProgress.Root)
const Header = ReactStyle.make(ProgressWebRecipe, { slot: "header" })("div")
const Label = ReactStyle.make(ProgressWebRecipe, { slot: "label" })(BaseProgress.Label)
const Value = ReactStyle.make(ProgressWebRecipe, { slot: "value" })(BaseProgress.Value)
const Track = ReactStyle.make(ProgressWebRecipe, { slot: "track" })(BaseProgress.Track)
const Indicator = ReactStyle.make(ProgressWebRecipe, { slot: "indicator" })(BaseProgress.Indicator)

export const ProgressReact = ({
  label,
  valueText,
  ...root
}: Omit<BaseProgress.Root.Props, "className" | "render" | "children"> & {
  readonly label: ReactNode
  readonly valueText?: string | undefined
}) => (
  <Root
    {...Match.value(valueText).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((text) => ({ getAriaValueText: () => text }))
    )}
    {...root}
  >
    <Header>
      <Label>{label}</Label>
      <Value aria-hidden="true">{(formattedValue) => valueText ?? formattedValue}</Value>
    </Header>
    <Track>
      <Indicator />
    </Track>
  </Root>
)
