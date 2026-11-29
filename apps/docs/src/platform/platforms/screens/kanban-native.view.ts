import type * as UiNative from "@effect/ui-native/Native"
import { MenuNative } from "@weft/components/menu-native"
import { SortableListNative } from "@weft/components/sortable-list-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const lanes = [
  {
    id: "todo",
    title: "To do",
    cards: [
      { id: "tokens", label: "Audit the tokens" },
      { id: "dark", label: "Chart dark mode" },
      { id: "docs", label: "Theming guide" }
    ]
  },
  {
    id: "doing",
    title: "In progress",
    cards: [
      { id: "kanban", label: "Kanban template" },
      { id: "inbox", label: "Inbox template" }
    ]
  },
  {
    id: "done",
    title: "Done",
    cards: [{ id: "rename", label: "Rename to Weft" }]
  }
]

const MoveMenu = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  MenuNative(h, look, {
    trigger: "Move “Kanban template”",
    open: true,
    highlighted: "done",
    items: [
      { value: "todo", label: "To do" },
      { value: "done", label: "Done" }
    ]
  })

const Lane = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  lane: (typeof lanes)[number]
) =>
  h.view.style({ flexDirection: "column", gap: 8 }).children(
    h.view
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 4
      })
      .children(
        TextNative(h, look, {
          size: "1",
          tone: "muted",
          weight: "semibold",
          caps: true,
          children: lane.title
        }),
        TextNative(h, look, {
          size: "1",
          tone: "muted",
          children: String(lane.cards.length)
        })
      ),
    SortableListNative(h, look, {
      label: lane.title,
      items: lane.cards,
      moving: "kanban"
    }),
    ...Match.value(lane.id).pipe(
      Match.when("doing", () => [MoveMenu(h, look)]),
      Match.orElse(() => [])
    )
  )

export const KanbanNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view
    .style({ flexDirection: "column", gap: 20 })
    .children(
      h.view
        .style({ flexDirection: "column", gap: 4 })
        .children(
          TextNative(h, look, {
            size: "6",
            weight: "semibold",
            children: "Project board"
          }),
          TextNative(h, look, {
            size: "2",
            tone: "muted",
            children: "6 cards across 3 lanes"
          })
        ),
      ...lanes.map((lane) => Lane(h, look, lane))
    )
