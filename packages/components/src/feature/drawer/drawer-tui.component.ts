import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ButtonTui, type ButtonTuiOptions } from "../../platform/button/button-tui.component.ts"
import { DrawerTuiRecipe } from "./drawer.component.recipe.tui.ts"

export const DrawerTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly title: string
    readonly side?: "right" | "left" | "bottom" | undefined
    readonly description?: string | undefined
    readonly body?: string | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly actions?: ReadonlyArray<{ readonly label: string; readonly tone?: ButtonTuiOptions["tone"] }> | undefined
    readonly close?: string | undefined
  }
) => {
  const side = options.side ?? "right"
  const { popup, title, description, content, footer, handle } = getTuiStyles({
    recipe: DrawerTuiRecipe,
    ...look,
    props: { side }
  })
  return h.box
    .style({
      width: "100%",
      flexDirection: "row",
      justifyContent: Match.value(side).pipe(
        Match.when("left", () => "flex-start" as const),
        Match.orElse(() => "flex-end" as const)
      )
    })
    .children(
      h.box
        .style({
          ...popup.box,
          flexDirection: "column",
          flexGrow: Match.value(side).pipe(
            Match.when("bottom", () => 1),
            Match.orElse(() => 0)
          )
        })
        .children(
          ...Match.value(handle.box.visible).pipe(
            Match.when(false, () => []),
            Match.orElse(() => [
              h.box.style({ alignSelf: "center" }).children(h.text.style(handle.text).children("━━━━━━"))
            ])
          ),
          h.box.style({ flexDirection: "column" }).children(
            h.text.style(title.text).children(options.title),
            ...Match.value(options.description).pipe(
              Match.when(undefined, () => []),
              Match.orElse((text) => [h.text.style(description.text).children(text)])
            )
          ),
          ...Match.value(options.body).pipe(
            Match.when(undefined, () => []),
            Match.orElse((text) => [h.box.style(content.box).children(h.text.style(content.text).children(text))])
          ),
          ...Match.value((options.children ?? []).length).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [
              h.box.style({ ...content.box, flexDirection: "column" }).children(...(options.children ?? []))
            ])
          ),
          h.box
            .style({ ...footer.box, flexDirection: "row" })
            .children(
              ...(options.actions ?? []).map((action) =>
                ButtonTui(h, look, { label: action.label, tone: action.tone ?? "neutral" })
              ),
              ButtonTui(h, look, { label: options.close ?? "Close", tone: "neutral", focused: true })
            )
        )
    )
}
