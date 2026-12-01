import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Children, type ReactNode } from "react"
import { ButtonReactTui, type ButtonReactTuiOptions } from "../../platform/button/button-react-tui.component.tsx"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { PopoverTuiRecipe } from "./popover.component.recipe.tui.ts"

export const PopoverReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly trigger: string
  readonly tone?: ButtonReactTuiOptions["tone"]
  readonly title?: string | undefined
  readonly description?: string | undefined
  readonly body?: string | undefined
  readonly children?: ReactNode
  readonly wide?: boolean | undefined
}) => {
  const { positioner, popup, title, description, body } = getTuiStyles({
    recipe: PopoverTuiRecipe,
    ...look,
    props: { wide: options.wide }
  })
  return (
    <TuiBox style={{ flexDirection: "column", alignItems: "flex-start" }}>
      <ButtonReactTui look={look} label={options.trigger} tone={options.tone ?? "neutral"} />
      <TuiBox style={{ ...positioner.box, flexDirection: "column" }}>
        <TuiBox style={{ ...popup.box, flexDirection: "column" }}>
          {Match.value(options.title).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <TuiText style={title.text}>{text}</TuiText>)
          )}
          {Match.value(options.description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <TuiText style={description.text}>{text}</TuiText>)
          )}
          {Match.value(options.body === undefined && Children.toArray(options.children).length === 0).pipe(
            Match.when(true, () => null),
            Match.orElse(() => (
              <TuiBox style={{ ...body.box, flexDirection: "column" }}>
                {[options.body ?? []].flat().map((line, index) => (
                  <TuiText key={index} style={body.text}>
                    {line}
                  </TuiText>
                ))}
                {options.children}
              </TuiBox>
            ))
          )}
        </TuiBox>
      </TuiBox>
    </TuiBox>
  )
}
