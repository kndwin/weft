import { UiSchema } from "@effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { ButtonTui } from "@weft/components/button-tui"
import { SectionTui } from "@weft/components/section-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  Moved: { delta: Schema.Number },
  Opened: {},
  Downloaded: {}
})

const Entry = Schema.Struct({
  name: Schema.String,
  size: Schema.Number,
  folder: Schema.Boolean,
  modified: Schema.String
})

const Column = Schema.Struct({
  name: Schema.String,
  width: Schema.Number,
  grow: Schema.Number,
  entries: Schema.Array(Entry)
})

const Model = Schema.Struct({
  columns: Schema.Array(Column),
  path: Schema.Array(Schema.String),
  selected: Schema.String,
  status: Schema.Literals(["idle", "opened", "downloaded"])
})

type Model = typeof Model.Type

type Column = typeof Column.Type

type Entry = typeof Entry.Type

const Screen = OpenTui.component({
  name: "FileExplorerScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

const folder = (name: string) => ({
  name,
  size: 0,
  folder: true,
  modified: ""
})

export const initial: Model = {
  columns: [
    {
      name: "weft",
      width: 20,
      grow: 0,
      entries: [
        folder("apps"),
        folder("packages"),
        { name: "README.md", size: 9, folder: false, modified: "Mon" },
        { name: "logo.svg", size: 1, folder: false, modified: "Mon" }
      ]
    },
    {
      name: "packages",
      width: 24,
      grow: 0,
      entries: [
        folder("components"),
        folder("design-system"),
        folder("engine-html-css")
      ]
    },
    {
      name: "components",
      width: 30,
      grow: 1,
      entries: [
        {
          name: "button.component.ts",
          size: 2,
          folder: false,
          modified: "Tue"
        },
        {
          name: "contract.token.ts",
          size: 3,
          folder: false,
          modified: "Today, 11:02"
        }
      ]
    }
  ],
  path: ["packages", "components"],
  selected: "contract.token.ts",
  status: "idle"
}

const hints = ["↑↓ move", "⏎ open", "d download", "ctrl+c quit"]

const getFiles = (model: Model) => model.columns.at(-1)?.entries ?? []

const getSize = (entry: Entry) =>
  Match.value(entry.folder).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => `${entry.size} KB`)
  )

const getState = (model: Model, column: number, entry: Entry) =>
  Match.value(column === model.columns.length - 1).pipe(
    Match.when(true, () =>
      Match.value(entry.name === model.selected).pipe(
        Match.when(true, () => "selected" as const),
        Match.orElse(() => "idle" as const)
      )
    ),
    Match.orElse(() =>
      Match.value(entry.name === model.path[column]).pipe(
        Match.when(true, () => "open" as const),
        Match.orElse(() => "idle" as const)
      )
    )
  )

const Row = <M>(
  h: OpenTui.H<M>,
  look: Look,
  entry: Entry,
  state: "idle" | "open" | "selected"
) => {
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
      Match.value(state).pipe(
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
      TextTui(h, look, { tone: "muted", children: getSize(entry) })
    )
  return Match.value(state).pipe(
    Match.when("idle", () => line),
    Match.orElse(() =>
      SectionTui(h, look, { surface: "muted", children: [line] })
    )
  )
}

const Pane = <M>(
  h: OpenTui.H<M>,
  look: Look,
  model: Model,
  column: Column,
  index: number
) =>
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
          h.box.style({ paddingX: 1 }).children(
            TextTui(h, look, {
              tone: "muted",
              weight: "semibold",
              children: column.name
            })
          ),
          h.box
            .style({ flexDirection: "column", minHeight: 4 })
            .children(
              ...column.entries.map((entry) =>
                Row(h, look, entry, getState(model, index, entry))
              )
            )
        ]
      })
    )

const Detail = <M>(h: OpenTui.H<M>, look: Look, label: string, value: string) =>
  h.box
    .style({ flexDirection: "row" })
    .children(
      h.box
        .style({ width: 10 })
        .children(TextTui(h, look, { tone: "muted", children: label })),
      TextTui(h, look, { children: value })
    )

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const files = getFiles(model)
  const file = files.find((entry) => entry.name === model.selected)
  const trail = model.columns.map((column) => column.name)
  const details = [
    { label: "Kind", value: "TypeScript" },
    { label: "Size", value: `${file?.size ?? 0} KB` },
    { label: "Modified", value: file?.modified ?? "" },
    { label: "Where", value: trail.join("/") }
  ]
  const summary = Match.value(model.status).pipe(
    Match.when(
      "idle",
      () =>
        `${files.length} items · ${files.reduce((sum, entry) => sum + entry.size, 0)} KB`
    ),
    Match.when("opened", () => `opened ${model.selected}`),
    Match.when("downloaded", () => `downloaded ${model.selected}`),
    Match.exhaustive
  )
  return h.box
    .style({ flexDirection: "column", gap: 1, width: "100%" })
    .children(
      h.box
        .style({ flexDirection: "row", justifyContent: "space-between" })
        .children(
          h.box.style({ flexDirection: "row", gap: 1 }).children(
            TextTui(h, look, {
              tone: "muted",
              children: `${trail.slice(0, -1).join(" › ")} ›`
            }),
            TextTui(h, look, {
              weight: "semibold",
              children: trail.at(-1) ?? ""
            })
          ),
          TextTui(h, look, { tone: "muted", children: summary })
        ),
      h.box
        .style({ flexDirection: "row", gap: 1 })
        .children(
          ...model.columns.map((column, index) =>
            Pane(h, look, model, column, index)
          )
        ),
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
                children: model.selected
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
                    .map((detail) =>
                      Detail(h, look, detail.label, detail.value)
                    )
                ),
              h.box
                .style({ flexDirection: "column" })
                .children(
                  ...details
                    .slice(2)
                    .map((detail) =>
                      Detail(h, look, detail.label, detail.value)
                    )
                )
            )
        ]
      }),
      TextTui(h, look, { tone: "muted", children: hints.join("   ") })
    )
})

export default Screen.make({
  init: () => initial,
  update: {
    Moved: ($, { delta }) => {
      const files = getFiles($.model)
      const index = files.findIndex((entry) => entry.name === $.model.selected)
      const next = files[Math.min(files.length - 1, Math.max(0, index + delta))]
      return $.evolve({
        selected: next?.name ?? $.model.selected,
        status: "idle"
      })
    },
    Opened: ($) => $.evolve({ status: "opened" }),
    Downloaded: ($) => $.evolve({ status: "downloaded" })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "up", message: Msg.Moved({ delta: -1 }) },
      { key: "down", message: Msg.Moved({ delta: 1 }) },
      { key: "return", message: Msg.Opened() },
      { key: "d", message: Msg.Downloaded() }
    ])
  ],
  view
})
