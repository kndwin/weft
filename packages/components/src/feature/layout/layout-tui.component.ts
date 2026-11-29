import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { Match } from "effect"
import { TextTui } from "../../platform/text/text-tui.component.ts"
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
  const withoutStrayBorder = ({ borderColor, borderStyle, focusedBorderColor, ...box }: typeof root.box) =>
    Match.value(box.border === true).pipe(
      Match.when(true, () => ({ ...box, borderColor, borderStyle, focusedBorderColor })),
      Match.orElse(() => box)
    )
  const region = (
    slot: string | ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined,
    box: typeof root.box,
    text: (label: string) => OpenTui.NoTextInput<Msg, unknown>
  ) =>
    [slot ?? []]
      .filter((value) => value.length > 0)
      .map((value) =>
        h.box.style(withoutStrayBorder(box)).children(
          ...Match.value(value).pipe(
            Match.when(Match.string, (label) => [text(label)]),
            Match.orElse((children) => children)
          )
        )
      )
  return h.box
    .style(root.box)
    .children(
      ...region(options.header, header.box, (label) => TextTui(h, look, { weight: "semibold", children: label })),
      h.box
        .style({ flexDirection: "row" })
        .children(
          ...region(options.start, getPanel("start").box, (label) =>
            TextTui(h, look, { tone: "muted", children: label })
          ),
          ...region(options.content ?? " ", content.box, (label) => TextTui(h, look, { children: label })),
          ...region(options.end, getPanel("end").box, (label) => TextTui(h, look, { tone: "muted", children: label }))
        ),
      ...region(options.footer, footer.box, (label) => TextTui(h, look, { tone: "muted", children: label }))
    )
}
