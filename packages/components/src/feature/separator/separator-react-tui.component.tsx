import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Fragment } from "react"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { SeparatorTuiRecipe } from "./separator.component.recipe.tui.ts"

export const SeparatorReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof SeparatorTuiRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<string> | undefined
}) => {
  const { root } = getTuiStyles({ recipe: SeparatorTuiRecipe, ...look, props: options })
  const { backgroundColor, width: _width, height: _height, minHeight: _minHeight, ...layout } = root.box
  const line = { fg: backgroundColor ?? "transparent" }
  const vertical = options.orientation === "vertical"
  const rule = Match.value(vertical).pipe(
    Match.when(true, () => <TuiText style={line}>│</TuiText>),
    Match.orElse(() => (
      <TuiBox
        style={{
          width: "100%",
          height: 1,
          border: ["top"],
          borderStyle: "single",
          borderColor: backgroundColor ?? "transparent"
        }}
      />
    ))
  )
  const items = options.items ?? []
  return Match.value(items.length).pipe(
    Match.when(0, () => <TuiBox style={layout}>{rule}</TuiBox>),
    Match.orElse(() => (
      <TuiBox
        style={{
          flexDirection: Match.value(vertical).pipe(
            Match.when(true, () => "row" as const),
            Match.orElse(() => "column" as const)
          )
        }}
      >
        {items.map((item, index) => (
          <Fragment key={index}>
            {Match.value(index).pipe(
              Match.when(0, () => null),
              Match.orElse(() => <TuiBox style={layout}>{rule}</TuiBox>)
            )}
            <TuiText style={root.text}>{item}</TuiText>
          </Fragment>
        ))}
      </TuiBox>
    ))
  )
}
