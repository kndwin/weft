import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import * as Tui from "@weft/engine-tui/tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { FileDropTuiRecipe } from "./file-drop.component.recipe.tui.ts"

export const FileDropTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly trigger?: string | undefined
    readonly hint?: string | undefined
    readonly over?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: boolean | undefined
    readonly files?: ReadonlyArray<{ readonly name: string; readonly size?: string | undefined }> | undefined
  }
) => {
  const disabled = options.disabled === true
  const { root, label, trigger, hint } = getTuiStyles({
    recipe: FileDropTuiRecipe,
    ...look,
    states: { over: options.over === true, disabled, focusVisible: options.focused === true }
  })
  const dim = root.text.attributes ?? 0
  const tint = (text: { readonly fg?: string; readonly attributes?: number }) => ({
    ...text,
    attributes: (text.attributes ?? 0) | dim
  })
  const action = options.trigger ?? "Choose files"
  const note = options.hint ?? "or drop them here"
  const padX = root.box.paddingLeft ?? 0
  const padY = root.box.paddingTop ?? 0
  const left = trigger.box.paddingLeft ?? 0
  const right = trigger.box.paddingRight ?? 0
  const button = action.length + left + right
  const width = Math.max(options.label.length, note.length, button, 30) + padX * 2
  const fill = root.box.backgroundColor ?? "transparent"
  const frame = { fg: root.box.borderColor ?? "", attributes: dim }
  const edge = { fg: trigger.box.backgroundColor ?? "transparent", attributes: dim }
  const blank = Array.makeBy(padY, () => h.text.children(" "))
  const body = [
    ...blank,
    h.text.style(tint(hint.text)).children("↑"),
    h.text.style(tint(label.text)).children(options.label),
    h.text.style(edge).children(Tui.HalfBlock.top.repeat(button)),
    h.box
      .style({ backgroundColor: trigger.box.backgroundColor ?? "transparent", paddingLeft: left, paddingRight: right })
      .children(h.text.style(tint(trigger.text)).children(action)),
    h.text.style(edge).children(Tui.HalfBlock.bottom.repeat(button)),
    h.text.style(tint(hint.text)).children(note),
    ...blank
  ]
  const side = h.box
    .style({ flexDirection: "column", flexShrink: 0 })
    .children(...body.map(() => h.text.style(frame).children("╎")))
  const zone = h.box
    .style({ flexDirection: "column" })
    .children(
      h.text.style(frame).children(`╭${"╌".repeat(width)}╮`),
      h.box
        .style({ flexDirection: "row" })
        .children(
          side,
          h.box
            .style({ flexDirection: "column", alignItems: "center", width, backgroundColor: fill })
            .children(...body),
          side
        ),
      h.text.style(frame).children(`╰${"╌".repeat(width)}╯`)
    )
  const files = options.files ?? []
  return h.box.style({ flexDirection: "column", gap: 1 }).children(
    zone,
    ...Match.value(Array.isReadonlyArrayNonEmpty(files)).pipe(
      Match.when(true, () => [
        h.box
          .style({ flexDirection: "column", width: width + 2 })
          .children(
            ...files.map((file) =>
              h.box
                .style({ flexDirection: "row", justifyContent: "space-between" })
                .children(
                  h.box
                    .style({ flexDirection: "row", gap: 1 })
                    .children(
                      h.text.style(tint(hint.text)).children("▪"),
                      h.text.style(tint(trigger.text)).children(file.name)
                    ),
                  h.text.style(tint(hint.text)).children(file.size ?? "")
                )
            )
          )
      ]),
      Match.orElse(() => [])
    )
  )
}
