import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import {
  HStackNative,
  StackItemNative,
  VStackNative
} from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const tabs = ["Recents", "Browse", "Shared"] as const

const Msg = UiSchema.TaggedEnum({
  FileSelected: { name: Schema.String },
  TabSelected: { tab: Schema.Literals(tabs) }
})

type Msg = typeof Msg.Type

const File = Schema.Struct({
  name: Schema.String,
  size: Schema.Number,
  modified: Schema.String
})

const Model = Schema.Struct({
  folder: Schema.String,
  parent: Schema.String,
  where: Schema.String,
  files: Schema.Array(File),
  selected: Schema.String,
  tab: Schema.Literals(tabs)
})

type Model = typeof Model.Type

type File = typeof File.Type

const Screen = Native.component({
  name: "FileExplorerScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: Model = {
  folder: "components",
  parent: "packages",
  where: "weft/packages/components",
  files: [
    { name: "button.component.ts", size: 2, modified: "Tue" },
    { name: "contract.token.ts", size: 3, modified: "Today, 11:02" },
    { name: "select.component.ts", size: 4, modified: "Mon" }
  ],
  selected: "contract.token.ts",
  tab: "Browse"
}

const FileRow = (h: Native.H<Msg>, look: Look, model: Model, file: File) => {
  const row = HStackNative(h, look, {
    justify: "between",
    padX: "3",
    padY: "2",
    children: [
      VStackNative(h, look, {
        gap: "1",
        children: [
          TextNative(h, look, { weight: "medium", children: file.name }),
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            children: `${file.size} KB · ${file.modified}`
          })
        ]
      }),
      TextNative(h, look, { tone: "muted", children: "›" })
    ]
  })
  return h.view
    .on("press", () => Msg.FileSelected({ name: file.name }))
    .children(
      Match.value(file.name === model.selected).pipe(
        Match.when(true, () =>
          SectionNative(h, look, { surface: "muted", children: [row] })
        ),
        Match.orElse(() => row)
      )
    )
}

const Detail = <M>(h: Native.H<M>, look: Look, label: string, value: string) =>
  HStackNative(h, look, {
    gap: "3",
    align: "stretch",
    justify: "between",
    children: [
      TextNative(h, look, { tone: "muted", children: label }),
      TextNative(h, look, { children: value })
    ]
  })

const TabBar = (h: Native.H<Msg>, look: Look, model: Model) =>
  VStackNative(h, look, {
    gap: "2",
    children: [
      SeparatorNative(h, look),
      HStackNative(h, look, {
        align: "stretch",
        justify: "around",
        children: tabs.map((tab) =>
          h.view
            .on("press", () => Msg.TabSelected({ tab }))
            .children(
              Match.value(tab === model.tab).pipe(
                Match.when(true, () =>
                  TextNative(h, look, {
                    size: "1",
                    weight: "semibold",
                    tone: "accent",
                    children: tab
                  })
                ),
                Match.orElse(() =>
                  TextNative(h, look, {
                    size: "1",
                    tone: "muted",
                    children: tab
                  })
                )
              )
            )
        )
      })
    ]
  })

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const file = model.files.find((entry) => entry.name === model.selected)
  const total = model.files.reduce((sum, entry) => sum + entry.size, 0)
  const details = [
    { label: "Kind", value: "TS" },
    { label: "Size", value: `${file?.size ?? 0} KB` },
    { label: "Modified", value: file?.modified ?? "" },
    { label: "Where", value: model.where }
  ]
  return VStackNative(h, look, {
    gap: "4",
    children: [
      HStackNative(h, look, {
        justify: "between",
        children: [
          TextNative(h, look, {
            tone: "accent",
            children: `‹ ${model.parent}`
          }),
          TextNative(h, look, { tone: "accent", children: "Select" })
        ]
      }),
      VStackNative(h, look, {
        gap: "1",
        children: [
          TextNative(h, look, {
            size: "6",
            weight: "semibold",
            children: model.folder
          }),
          TextNative(h, look, {
            size: "2",
            tone: "muted",
            children: `${model.files.length} files · ${total} KB`
          })
        ]
      }),
      SectionNative(h, look, {
        surface: "card",
        pad: "1",
        children: model.files.map((entry) => FileRow(h, look, model, entry))
      }),
      SectionNative(h, look, {
        surface: "card",
        pad: "4",
        gap: "2",
        children: [
          TextNative(h, look, {
            weight: "semibold",
            children: model.selected
          }),
          ...details.map((detail) =>
            Detail(h, look, detail.label, detail.value)
          ),
          HStackNative(h, look, {
            gap: "2",
            align: "stretch",
            children: [
              StackItemNative(h, look, {
                grow: true,
                children: [
                  ButtonNative(h, look, { tone: "primary", label: "Open" })
                ]
              }),
              StackItemNative(h, look, {
                grow: true,
                children: [ButtonNative(h, look, { label: "Download" })]
              })
            ]
          })
        ]
      }),
      TabBar(h, look, model)
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    FileSelected: ($, { name }) => $.evolve({ selected: name }),
    TabSelected: ($, { tab }) => $.evolve({ tab })
  },
  view
})
