import type { OpenTui } from "@effect/ui-opentui"
import { MenuPopupTui } from "@weft/components/menu-tui"
import { SortableListTui } from "@weft/components/sortable-list-tui"
import { TextTui } from "@weft/components/text-tui"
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

const MoveMenu = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", paddingX: 1 }).children(
    TextTui(h, look, { tone: "muted", children: "Move to…" }),
    MenuPopupTui(h, look, {
      highlighted: "done",
      items: [
        { value: "todo", label: "To do", shortcut: "1" },
        { value: "done", label: "Done", shortcut: "3" }
      ]
    })
  )

const Lane = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  lane: (typeof lanes)[number]
) =>
  h.box
    .style({ flexDirection: "column", gap: 1, flexGrow: 1, flexBasis: 0 })
    .children(
      h.box
        .style({
          flexDirection: "row",
          justifyContent: "space-between",
          paddingX: 1
        })
        .children(
          TextTui(h, look, {
            weight: "semibold",
            caps: true,
            children: lane.title
          }),
          TextTui(h, look, {
            tone: "muted",
            children: String(lane.cards.length)
          })
        ),
      SortableListTui(h, look, {
        label: lane.title,
        items: lane.cards,
        moving: "kanban"
      }),
      ...Match.value(lane.id).pipe(
        Match.when("doing", () => [MoveMenu(h, look)]),
        Match.orElse(() => [])
      )
    )

export const KanbanTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box
    .style({ flexDirection: "column", gap: 1, width: "100%" })
    .children(
      h.box
        .style({ flexDirection: "row", justifyContent: "space-between" })
        .children(
          TextTui(h, look, { weight: "semibold", children: "Project board" }),
          TextTui(h, look, { tone: "muted", children: "6 cards · 3 lanes" })
        ),
      h.box
        .style({ flexDirection: "row", gap: 1, alignItems: "flex-start" })
        .children(...lanes.map((lane) => Lane(h, look, lane))),
      h.box
        .style({ flexDirection: "row", justifyContent: "space-between" })
        .children(
          TextTui(h, look, {
            tone: "muted",
            children: "←→ lane  ↑↓ card  space lift  m move  q quit"
          }),
          TextTui(h, look, {
            tone: "accent",
            children: "moving: Kanban template"
          })
        )
    )
