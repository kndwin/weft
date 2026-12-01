import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import type { ReactNode } from "react"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import { SectionTuiRecipe } from "./section.component.recipe.tui.ts"

export const SectionReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof SectionTuiRecipe> & {
  readonly look: Look
  readonly title?: string | undefined
  readonly description?: string | undefined
  readonly items?: ReadonlyArray<string> | undefined
  readonly children?: ReactNode
}) => {
  const { root } = getTuiStyles({ recipe: SectionTuiRecipe, ...look, props: options })
  return (
    <TuiBox style={root.box}>
      {[options.title ?? []].flat().map((text, index) => (
        <TextReactTui key={`title-${index}`} look={look} weight="semibold">
          {text}
        </TextReactTui>
      ))}
      {[options.description ?? []].flat().map((text, index) => (
        <TextReactTui key={`description-${index}`} look={look} tone="muted">
          {text}
        </TextReactTui>
      ))}
      {(options.items ?? []).map((item, index) => (
        <TextReactTui key={`item-${index}`} look={look}>
          {item}
        </TextReactTui>
      ))}
      {options.children}
    </TuiBox>
  )
}
