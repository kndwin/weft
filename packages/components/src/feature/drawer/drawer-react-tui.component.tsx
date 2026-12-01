import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Children, type ReactNode } from "react"
import { ButtonReactTui, type ButtonReactTuiOptions } from "../../platform/button/button-react-tui.component.tsx"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { DrawerTuiRecipe } from "./drawer.component.recipe.tui.ts"

export const DrawerReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly title: string
  readonly side?: "right" | "left" | "bottom" | undefined
  readonly description?: string | undefined
  readonly body?: string | undefined
  readonly children?: ReactNode
  readonly actions?:
    | ReadonlyArray<{ readonly label: string; readonly tone?: ButtonReactTuiOptions["tone"] }>
    | undefined
  readonly close?: string | undefined
}) => {
  const side = options.side ?? "right"
  const { popup, title, description, content, footer, handle } = getTuiStyles({
    recipe: DrawerTuiRecipe,
    ...look,
    props: { side }
  })
  return (
    <TuiBox
      style={{
        width: "100%",
        flexDirection: "row",
        justifyContent: Match.value(side).pipe(
          Match.when("left", () => "flex-start" as const),
          Match.orElse(() => "flex-end" as const)
        )
      }}
    >
      <TuiBox
        style={{
          ...popup.box,
          flexDirection: "column",
          flexGrow: Match.value(side).pipe(
            Match.when("bottom", () => 1),
            Match.orElse(() => 0)
          )
        }}
      >
        {Match.value(handle.box.visible).pipe(
          Match.when(false, () => null),
          Match.orElse(() => (
            <TuiBox style={{ alignSelf: "center" }}>
              <TuiText style={handle.text}>━━━━━━</TuiText>
            </TuiBox>
          ))
        )}
        <TuiBox style={{ flexDirection: "column" }}>
          <TuiText style={title.text}>{options.title}</TuiText>
          {Match.value(options.description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <TuiText style={description.text}>{text}</TuiText>)
          )}
        </TuiBox>
        {Match.value(options.body).pipe(
          Match.when(undefined, () => null),
          Match.orElse((text) => (
            <TuiBox style={content.box}>
              <TuiText style={content.text}>{text}</TuiText>
            </TuiBox>
          ))
        )}
        {Match.value(Children.toArray(options.children).length).pipe(
          Match.when(0, () => null),
          Match.orElse(() => <TuiBox style={{ ...content.box, flexDirection: "column" }}>{options.children}</TuiBox>)
        )}
        <TuiBox style={{ ...footer.box, flexDirection: "row" }}>
          {(options.actions ?? []).map((action, index) => (
            <ButtonReactTui key={index} look={look} label={action.label} tone={action.tone ?? "neutral"} />
          ))}
          <ButtonReactTui look={look} label={options.close ?? "Close"} tone="neutral" focused={true} />
        </TuiBox>
      </TuiBox>
    </TuiBox>
  )
}
