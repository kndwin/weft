import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import type { ReactNode } from "react"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CenterTuiRecipe } from "./center.component.recipe.tui.ts"
import { SectionTuiRecipe } from "./section.component.recipe.tui.ts"
import { SectionReactTui } from "./section-react-tui.component.tsx"

export const CenterReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof CenterTuiRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<string> | undefined
  readonly frame?: Recipe.Props<typeof SectionTuiRecipe>["surface"]
  readonly children?: ReactNode
}) => {
  const { root } = getTuiStyles({ recipe: CenterTuiRecipe, ...look, props: options })
  const center = (
    <TuiBox style={root.box}>
      {(options.items ?? []).map((label, index) => (
        <SectionReactTui key={index} look={look} surface="card" pad="4" items={[label]} />
      ))}
      {options.children}
    </TuiBox>
  )
  return Match.value(options.frame).pipe(
    Match.when(undefined, () => center),
    Match.orElse((surface) => {
      const frame = getTuiStyles({ recipe: SectionTuiRecipe, ...look, props: { surface, pad: "6" } }).root
      return <TuiBox style={{ ...frame.box, alignSelf: "stretch" }}>{center}</TuiBox>
    })
  )
}
