import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Children, type ReactNode } from "react"
import { ButtonReactTui, type ButtonReactTuiOptions } from "../../platform/button/button-react-tui.component.tsx"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { DialogTuiRecipe } from "./dialog.component.recipe.tui.ts"

export const DialogReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly title: string
  readonly description?: string | undefined
  readonly body?: string | undefined
  readonly children?: ReactNode
  readonly field?: { readonly label: string; readonly value: string } | undefined
  readonly actions?:
    | ReadonlyArray<{
        readonly label: string
        readonly tone?: ButtonReactTuiOptions["tone"]
        readonly focused?: boolean | undefined
      }>
    | undefined
  readonly closable?: boolean | undefined
  readonly size?: "1" | "2" | undefined
  readonly wide?: boolean | undefined
}) => {
  const { popup, header, title, description, body, footer, close } = getTuiStyles({
    recipe: DialogTuiRecipe,
    ...look,
    props: { size: options.size, wide: options.wide }
  })
  const actions = options.actions ?? []
  return (
    <TuiBox style={{ ...popup.box, flexDirection: "column" }}>
      <TuiBox style={{ flexDirection: "row", justifyContent: "space-between", gap: 2 }}>
        <TuiBox style={{ ...header.box, flexDirection: "column", flexShrink: 1 }}>
          <TuiText style={title.text}>{options.title}</TuiText>
          {Match.value(options.description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <TuiText style={description.text}>{text}</TuiText>)
          )}
        </TuiBox>
        {Match.value(options.closable === true).pipe(
          Match.when(true, () => <TuiText style={close.text}>✕</TuiText>),
          Match.orElse(() => null)
        )}
      </TuiBox>
      {Match.value(options.body).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <TuiText style={body.text}>{text}</TuiText>)
      )}
      {Match.value(Children.toArray(options.children).length).pipe(
        Match.when(0, () => null),
        Match.orElse(() => <TuiBox style={{ ...body.box, flexDirection: "column" }}>{options.children}</TuiBox>)
      )}
      {Match.value(options.field).pipe(
        Match.when(undefined, () => null),
        Match.orElse((field) => (
          <TuiBox style={{ ...body.box, flexDirection: "column" }}>
            <TuiText style={body.text}>{field.label}</TuiText>
            <TuiBox
              style={{
                border: true,
                borderStyle: "single",
                borderColor: popup.box.borderColor,
                paddingLeft: 1,
                paddingRight: 1
              }}
            >
              <TuiText style={body.text}>{`${field.value}▏`}</TuiText>
            </TuiBox>
          </TuiBox>
        ))
      )}
      {Match.value(actions.length).pipe(
        Match.when(0, () => null),
        Match.orElse(() => (
          <TuiBox style={{ ...footer.box, flexDirection: "row" }}>
            {actions.map((action, index) => (
              <ButtonReactTui
                key={index}
                look={look}
                label={action.label}
                tone={action.tone ?? "neutral"}
                focused={action.focused === true}
              />
            ))}
          </TuiBox>
        ))
      )}
    </TuiBox>
  )
}
