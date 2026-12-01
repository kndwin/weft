import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Fragment } from "react"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { AccordionTuiRecipe } from "./accordion.component.recipe.tui.ts"

export const AccordionReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly items: ReadonlyArray<{
    readonly value: string
    readonly title: string
    readonly content: string
    readonly disabled?: boolean | undefined
  }>
  readonly value: ReadonlyArray<string>
  readonly focused?: string | undefined
}) => {
  const { root } = getTuiStyles({ recipe: AccordionTuiRecipe, ...look })
  const width = Match.value(root.box.maxWidth).pipe(
    Match.when(Match.number, (max) => max),
    Match.orElse(() => 48)
  )
  const rule = (
    <TuiText style={{ fg: root.box.borderColor, wrapMode: "none" }}>
      {"─".repeat(width - 2 - (root.box.paddingLeft ?? 0) - (root.box.paddingRight ?? 0))}
    </TuiText>
  )
  return (
    <TuiBox style={root.box}>
      {options.items.map((entry, index) => {
        const open = options.value.includes(entry.value)
        const { item, header, trigger, icon, panel, content } = getTuiStyles({
          recipe: AccordionTuiRecipe,
          ...look,
          states: {
            open,
            disabled: entry.disabled === true,
            focusVisible: options.focused === entry.value
          }
        })
        return (
          <Fragment key={entry.value}>
            {Match.value(index).pipe(
              Match.when(0, () => null),
              Match.orElse(() => rule)
            )}
            <TuiBox style={item.box}>
              <TuiBox style={header.box}>
                <TuiBox style={{ ...trigger.box, flexDirection: "row" }}>
                  <TuiText style={icon.text}>
                    {Match.value(open).pipe(
                      Match.when(true, () => "▾"),
                      Match.orElse(() => "▸")
                    )}
                  </TuiText>
                  <TuiText style={trigger.text}>{entry.title}</TuiText>
                </TuiBox>
              </TuiBox>
              {Match.value(open).pipe(
                Match.when(true, () => (
                  <TuiBox style={panel.box}>
                    <TuiBox style={content.box}>
                      <TuiText style={content.text}>{entry.content}</TuiText>
                    </TuiBox>
                  </TuiBox>
                )),
                Match.orElse(() => null)
              )}
            </TuiBox>
          </Fragment>
        )
      })}
    </TuiBox>
  )
}
