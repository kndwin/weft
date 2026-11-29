import type { OpenTui } from "@effect/ui-opentui"
import { ButtonTui } from "@weft/components/button-tui"
import { SectionTui } from "@weft/components/section-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const columns = [
  {
    name: "weft",
    width: 20,
    grow: 0,
    entries: [
      { name: "apps", size: "", folder: true, state: "idle" },
      { name: "packages", size: "", folder: true, state: "open" },
      { name: "README.md", size: "9 KB", folder: false, state: "idle" },
      { name: "logo.svg", size: "1 KB", folder: false, state: "idle" }
    ]
  },
  {
    name: "packages",
    width: 24,
    grow: 0,
    entries: [
      { name: "components", size: "", folder: true, state: "open" },
      { name: "design-system", size: "", folder: true, state: "idle" },
      { name: "engine-html-css", size: "", folder: true, state: "idle" }
    ]
  },
  {
    name: "components",
    width: 30,
    grow: 1,
    entries: [
      {
        name: "button.component.ts",
        size: "2 KB",
        folder: false,
        state: "idle"
      },
      {
        name: "contract.token.ts",
        size: "3 KB",
        folder: false,
        state: "selected"
      }
    ]
  }
]

const details = [
  { label: "Kind", value: "TypeScript" },
  { label: "Size", value: "3 KB" },
  { label: "Modified", value: "Today, 11:02" },
  { label: "Where", value: "weft/packages/components" }
]

const hints = [
  "↑↓ move",
  "←→ column",
  "⏎ open",
  "d download",
  "/ search",
  "q quit"
]

type Column = (typeof columns)[number]

type Entry = Column["entries"][number]

const Row = <Msg>(h: OpenTui.H<Msg>, look: Look, entry: Entry) => {
  const glyph = Match.value(entry.folder).pipe(
    Match.when(true, () => "▸"),
    Match.orElse(() => " ")
  )
  const line = h.box
    .style({
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 1,
      paddingX: 1
    })
    .children(
      Match.value(entry.state).pipe(
        Match.when("selected", () =>
          TextTui(h, look, {
            tone: "accent",
            weight: "semibold",
            children: `${glyph} ${entry.name}`
          })
        ),
        Match.orElse(() =>
          TextTui(h, look, { children: `${glyph} ${entry.name}` })
        )
      ),
      TextTui(h, look, { tone: "muted", children: entry.size })
    )
  return Match.value(entry.state).pipe(
    Match.when("idle", () => line),
    Match.orElse(() =>
      SectionTui(h, look, { surface: "muted", children: [line] })
    )
  )
}

const Pane = <Msg>(h: OpenTui.H<Msg>, look: Look, column: Column) =>
  h.box
    .style({
      flexDirection: "column",
      flexBasis: column.width,
      flexGrow: column.grow,
      flexShrink: 0
    })
    .children(
      SectionTui(h, look, {
        surface: "card",
        children: [
          h.box
            .style({ paddingX: 1 })
            .children(
              TextTui(h, look, {
                tone: "muted",
                weight: "semibold",
                children: column.name
              })
            ),
          h.box
            .style({ flexDirection: "column", minHeight: 4 })
            .children(...column.entries.map((entry) => Row(h, look, entry)))
        ]
      })
    )

const Detail = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  label: string,
  value: string
) =>
  h.box
    .style({ flexDirection: "row" })
    .children(
      h.box
        .style({ width: 10 })
        .children(TextTui(h, look, { tone: "muted", children: label })),
      TextTui(h, look, { children: value })
    )

export const FileExplorerTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", gap: 1, width: "100%" }).children(
    h.box
      .style({ flexDirection: "row", justifyContent: "space-between" })
      .children(
        h.box
          .style({ flexDirection: "row", gap: 1 })
          .children(
            TextTui(h, look, { tone: "muted", children: "weft › packages ›" }),
            TextTui(h, look, { weight: "semibold", children: "components" })
          ),
        TextTui(h, look, { tone: "muted", children: "2 items · 5 KB" })
      ),
    h.box
      .style({ flexDirection: "row", gap: 1 })
      .children(...columns.map((column) => Pane(h, look, column))),
    SectionTui(h, look, {
      surface: "card",
      pad: "3",
      gap: "1",
      children: [
        h.box
          .style({
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"
          })
          .children(
            TextTui(h, look, {
              weight: "semibold",
              children: "contract.token.ts"
            }),
            h.box
              .style({ flexDirection: "row", gap: 2 })
              .children(
                ButtonTui(h, look, { tone: "primary", label: "Open" }),
                ButtonTui(h, look, { label: "Download" })
              )
          ),
        h.box
          .style({ flexDirection: "row", gap: 4 })
          .children(
            h.box
              .style({ flexDirection: "column" })
              .children(
                ...details
                  .slice(0, 2)
                  .map((detail) => Detail(h, look, detail.label, detail.value))
              ),
            h.box
              .style({ flexDirection: "column" })
              .children(
                ...details
                  .slice(2)
                  .map((detail) => Detail(h, look, detail.label, detail.value))
              )
          )
      ]
    }),
    TextTui(h, look, { tone: "muted", children: hints.join("   ") })
  )
