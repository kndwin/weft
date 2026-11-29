import type * as UiNative from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const files = [
  {
    name: "button.component.ts",
    size: "2 KB",
    modified: "Tue",
    selected: false
  },
  {
    name: "contract.token.ts",
    size: "3 KB",
    modified: "Today, 11:02",
    selected: true
  },
  {
    name: "select.component.ts",
    size: "4 KB",
    modified: "Mon",
    selected: false
  }
]

const details = [
  { label: "Kind", value: "TS" },
  { label: "Size", value: "3 KB" },
  { label: "Modified", value: "Today, 11:02" },
  { label: "Where", value: "weft/packages/components" }
]

const tabs = [
  { label: "Recents", current: false },
  { label: "Browse", current: true },
  { label: "Shared", current: false }
]

type File = (typeof files)[number]

const FileRow = <Msg>(h: UiNative.H<Msg>, look: Look, file: File) => {
  const row = h.view
    .style({
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 10
    })
    .children(
      h.view
        .style({ flexDirection: "column", gap: 2 })
        .children(
          TextNative(h, look, { weight: "medium", children: file.name }),
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            children: `${file.size} · ${file.modified}`
          })
        ),
      TextNative(h, look, { tone: "muted", children: "›" })
    )
  return Match.value(file.selected).pipe(
    Match.when(true, () =>
      SectionNative(h, look, { surface: "muted", children: [row] })
    ),
    Match.orElse(() => row)
  )
}

const Detail = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  label: string,
  value: string
) =>
  h.view
    .style({ flexDirection: "row", justifyContent: "space-between", gap: 12 })
    .children(
      TextNative(h, look, { tone: "muted", children: label }),
      TextNative(h, look, { children: value })
    )

const TabBar = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 8 }).children(
    SeparatorNative(h, look),
    h.view
      .style({ flexDirection: "row", justifyContent: "space-around" })
      .children(
        ...tabs.map((tab) =>
          Match.value(tab.current).pipe(
            Match.when(true, () =>
              TextNative(h, look, {
                size: "1",
                weight: "semibold",
                tone: "accent",
                children: tab.label
              })
            ),
            Match.orElse(() =>
              TextNative(h, look, {
                size: "1",
                tone: "muted",
                children: tab.label
              })
            )
          )
        )
      )
  )

export const FileExplorerNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 16 }).children(
    h.view
      .style({
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
      })
      .children(
        TextNative(h, look, { tone: "accent", children: "‹ packages" }),
        TextNative(h, look, { tone: "accent", children: "Select" })
      ),
    h.view
      .style({ flexDirection: "column", gap: 2 })
      .children(
        TextNative(h, look, {
          size: "6",
          weight: "semibold",
          children: "components"
        }),
        TextNative(h, look, {
          size: "2",
          tone: "muted",
          children: "3 files · 9 KB"
        })
      ),
    SectionNative(h, look, {
      surface: "card",
      pad: "1",
      children: files.map((file) => FileRow(h, look, file))
    }),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      gap: "2",
      children: [
        TextNative(h, look, {
          weight: "semibold",
          children: "contract.token.ts"
        }),
        ...details.map((detail) => Detail(h, look, detail.label, detail.value)),
        h.view
          .style({ flexDirection: "row", gap: 8 })
          .children(
            h.view
              .style({ flexGrow: 1 })
              .children(
                ButtonNative(h, look, { tone: "primary", label: "Open" })
              ),
            h.view
              .style({ flexGrow: 1 })
              .children(ButtonNative(h, look, { label: "Download" }))
          )
      ]
    }),
    TabBar(h, look)
  )
