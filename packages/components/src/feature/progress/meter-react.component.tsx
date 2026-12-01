import { Meter as BaseMeter } from "@base-ui/react/meter"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { ProgressWebRecipe } from "./progress.component.recipe.web.ts"

const Root = ReactStyle.make(ProgressWebRecipe)(BaseMeter.Root)
const Header = ReactStyle.make(ProgressWebRecipe, { slot: "header" })("div")
const Label = ReactStyle.make(ProgressWebRecipe, { slot: "label" })(BaseMeter.Label)
const Value = ReactStyle.make(ProgressWebRecipe, { slot: "value" })(BaseMeter.Value)
const Track = ReactStyle.make(ProgressWebRecipe, { slot: "track" })(BaseMeter.Track)
const Indicator = ReactStyle.make(ProgressWebRecipe, { slot: "indicator" })(BaseMeter.Indicator)

export const MeterReact = ({
  label,
  valueText,
  ...root
}: Omit<BaseMeter.Root.Props, "className" | "render" | "children"> & {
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
