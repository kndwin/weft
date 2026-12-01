import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ButtonTui, type ButtonTuiOptions } from "../../platform/button/button-tui.component.ts"
import { PopoverTuiRecipe } from "./popover.component.recipe.tui.ts"

export const PopoverTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly tone?: ButtonTuiOptions["tone"]
    readonly title?: string | undefined
    readonly description?: string | undefined
    readonly body?: string | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly wide?: boolean | undefined
  }
) => {
  const { positioner, popup, title, description, body } = getTuiStyles({
    recipe: PopoverTuiRecipe,
    ...look,
    props: { wide: options.wide }
  })
  return h.box.style({ flexDirection: "column", alignItems: "flex-start" }).children(
    ButtonTui(h, look, { label: options.trigger, tone: options.tone ?? "neutral" }),
    h.box.style({ ...positioner.box, flexDirection: "column" }).children(
      h.box.style({ ...popup.box, flexDirection: "column" }).children(
        ...Match.value(options.title).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [h.text.style(title.text).children(text)])
        ),
        ...Match.value(options.description).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [h.text.style(description.text).children(text)])
        ),
        ...Match.value(options.body === undefined && (options.children ?? []).length === 0).pipe(
          Match.when(true, () => []),
          Match.orElse(() => [
            h.box
              .style({ ...body.box, flexDirection: "column" })
              .children(
                ...[options.body ?? []].flat().map((line) => h.text.style(body.text).children(line)),
                ...(options.children ?? [])
              )
          ])
        )
      )
    )
  )
}
