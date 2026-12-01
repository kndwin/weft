import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Children, type ReactNode } from "react"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import {
  LayoutContentTuiRecipe,
  LayoutFooterTuiRecipe,
  LayoutHeaderTuiRecipe,
  LayoutPanelTuiRecipe,
  LayoutTuiRecipe
} from "./layout.component.recipe.tui.ts"

export const LayoutReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly header?: ReactNode
  readonly start?: ReactNode
  readonly content?: ReactNode
  readonly end?: ReactNode
  readonly footer?: ReactNode
}) => {
  const root = getTuiStyles({ recipe: LayoutTuiRecipe, ...look }).root
  const header = getTuiStyles({ recipe: LayoutHeaderTuiRecipe, ...look }).root
  const content = getTuiStyles({ recipe: LayoutContentTuiRecipe, ...look }).root
  const footer = getTuiStyles({ recipe: LayoutFooterTuiRecipe, ...look }).root
  const getPanel = (side: "start" | "end") =>
    getTuiStyles({ recipe: LayoutPanelTuiRecipe, ...look, props: { side } }).root
  const withoutStrayBorder = ({ borderColor, borderStyle, ...box }: typeof root.box) =>
    Match.value(box.border === true).pipe(
      Match.when(true, () => ({ ...box, borderColor, borderStyle })),
      Match.orElse(() => box)
    )
  const region = (slot: ReactNode, box: typeof root.box, text: (label: string) => ReactNode) =>
    Match.value(Children.toArray(slot).length > 0 && slot !== "").pipe(
      Match.when(true, () => (
        <TuiBox style={withoutStrayBorder(box)}>
          {Match.value(slot).pipe(
            Match.when(Match.string, (label) => text(label)),
            Match.orElse((children) => children)
          )}
        </TuiBox>
      )),
      Match.orElse(() => null)
    )
  return (
    <TuiBox style={root.box}>
      {region(options.header, header.box, (label) => (
        <TextReactTui look={look} weight="semibold">
          {label}
        </TextReactTui>
      ))}
      <TuiBox style={{ flexDirection: "row" }}>
        {region(options.start, getPanel("start").box, (label) => (
          <TextReactTui look={look} tone="muted">
            {label}
          </TextReactTui>
        ))}
        {region(options.content ?? " ", content.box, (label) => (
          <TextReactTui look={look}>{label}</TextReactTui>
        ))}
        {region(options.end, getPanel("end").box, (label) => (
          <TextReactTui look={look} tone="muted">
            {label}
          </TextReactTui>
        ))}
      </TuiBox>
      {region(options.footer, footer.box, (label) => (
        <TextReactTui look={look} tone="muted">
          {label}
        </TextReactTui>
      ))}
    </TuiBox>
  )
}
