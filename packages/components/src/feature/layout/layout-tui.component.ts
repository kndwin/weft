import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { Match } from "effect"
import {
  LayoutContentTuiRecipe,
  LayoutFooterTuiRecipe,
  LayoutHeaderTuiRecipe,
  LayoutPanelTuiRecipe,
  LayoutTuiRecipe
} from "./layout.component.recipe.tui.ts"

export const LayoutTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly header?: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly start?: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly content?: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly end?: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly footer?: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const root = getTuiStyles({ recipe: LayoutTuiRecipe, ...look }).root
  const header = getTuiStyles({ recipe: LayoutHeaderTuiRecipe, ...look }).root
  const content = getTuiStyles({ recipe: LayoutContentTuiRecipe, ...look }).root
  const footer = getTuiStyles({ recipe: LayoutFooterTuiRecipe, ...look }).root
  const getPanel = (side: "start" | "end") =>
    getTuiStyles({ recipe: LayoutPanelTuiRecipe, ...look, props: { side } }).root
  const region = (
    slot: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined,
    box: typeof root.box,
    text: (label: string) => OpenTui.NoTextInput<Msg, unknown>
  ) =>
    [slot ?? []]
      .filter((value) => value.length > 0)
      .map((value) =>
        h.box.style(box).children(
          ...Match.value(value).pipe(
            Match.when(Match.string, (label) => [text(label)]),
            Match.orElse((children) => children)
          )
        )
      )
  return h.box
    .style(root.box)
    .children(
      ...region(options.header, header.box, (label) => h.text.style(header.text).children(label)),
      h.box
        .style({ flexDirection: "row" })
        .children(
          ...region(options.start, getPanel("start").box, (label) =>
            h.text.style(getPanel("start").text).children(label)
          ),
          ...region(options.content ?? " ", content.box, (label) => h.text.style(root.text).children(label)),
          ...region(options.end, getPanel("end").box, (label) => h.text.style(getPanel("end").text).children(label))
        ),
      ...region(options.footer, footer.box, (label) => h.text.style(footer.text).children(label))
    )
}
