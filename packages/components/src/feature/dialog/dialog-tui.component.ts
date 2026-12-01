import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ButtonTui, type ButtonTuiOptions } from "../../platform/button/button-tui.component.ts"
import { DialogTuiRecipe } from "./dialog.component.recipe.tui.ts"

export const DialogTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly title: string
    readonly description?: string | undefined
    readonly body?: string | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly field?: { readonly label: string; readonly value: string } | undefined
    readonly actions?:
      | ReadonlyArray<{
          readonly label: string
          readonly tone?: ButtonTuiOptions["tone"]
          readonly focused?: boolean | undefined
        }>
      | undefined
    readonly closable?: boolean | undefined
    readonly size?: "1" | "2" | undefined
    readonly wide?: boolean | undefined
  }
) => {
  const { popup, header, title, description, body, footer, close } = getTuiStyles({
    recipe: DialogTuiRecipe,
    ...look,
    props: { size: options.size, wide: options.wide }
  })
  const actions = options.actions ?? []
  return h.box.style({ ...popup.box, flexDirection: "column" }).children(
    h.box.style({ flexDirection: "row", justifyContent: "space-between", gap: 2 }).children(
      h.box.style({ ...header.box, flexDirection: "column", flexShrink: 1 }).children(
        h.text.style(title.text).children(options.title),
        ...Match.value(options.description).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [h.text.style(description.text).children(text)])
        )
      ),
      ...Match.value(options.closable === true).pipe(
        Match.when(true, () => [h.text.style(close.text).children("✕")]),
        Match.orElse(() => [])
      )
    ),
    ...Match.value(options.body).pipe(
      Match.when(undefined, () => []),
      Match.orElse((text) => [h.text.style(body.text).children(text)])
    ),
    ...Match.value((options.children ?? []).length).pipe(
      Match.when(0, () => []),
      Match.orElse(() => [h.box.style({ ...body.box, flexDirection: "column" }).children(...(options.children ?? []))])
    ),
    ...Match.value(options.field).pipe(
      Match.when(undefined, () => []),
      Match.orElse((field) => [
        h.box.style({ ...body.box, flexDirection: "column" }).children(
          h.text.style(body.text).children(field.label),
          h.box
            .style({
              border: true,
              borderStyle: "single",
              borderColor: popup.box.borderColor,
              paddingLeft: 1,
              paddingRight: 1
            })
            .children(h.text.style(body.text).children(`${field.value}▏`))
        )
      ])
    ),
    ...Match.value(actions.length).pipe(
      Match.when(0, () => []),
      Match.orElse(() => [
        h.box.style({ ...footer.box, flexDirection: "row" }).children(
          ...actions.map((action) =>
            ButtonTui(h, look, {
              label: action.label,
              tone: action.tone ?? "neutral",
              focused: action.focused === true
            })
          )
        )
      ])
    )
  )
}
