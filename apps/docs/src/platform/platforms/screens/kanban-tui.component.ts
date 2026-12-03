import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { MenuPopupTui } from "@weft/components/menu-tui"
import { SortableListTui } from "@weft/components/sortable-list-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Array, Match, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  Selected: { card: Schema.String },
  LiftToggled: {},
  Moved: { lane: Schema.String }
})

const Card = Schema.Struct({ id: Schema.String, label: Schema.String })

const Lane = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  cards: Schema.Array(Card)
})

const Model = Schema.Struct({
  lanes: Schema.Array(Lane),
  moving: Schema.String,
  lifted: Schema.Boolean
})

type Model = typeof Model.Type

type Lane = typeof Lane.Type

const Screen = OpenTui.component({
  name: "KanbanScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: Model = {
  lanes: [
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
  ],
  moving: "kanban",
  lifted: true
}

const getLaneIndex = (model: Model) =>
  Math.max(
    0,
    model.lanes.findIndex((lane) =>
      lane.cards.some((card) => card.id === model.moving)
    )
  )

const getCards = (model: Model) => model.lanes[getLaneIndex(model)]?.cards ?? []

const getCardIndex = (model: Model) =>
  getCards(model).findIndex((card) => card.id === model.moving)

const getTarget = (model: Model) =>
  model.lanes[(getLaneIndex(model) + 1) % model.lanes.length]?.id ?? ""

const getNeighbour = (model: Model, delta: number) =>
  model.lanes[
    Math.min(model.lanes.length - 1, Math.max(0, getLaneIndex(model) + delta))
  ]

const getCardAt = (model: Model, delta: number) => {
  const cards = getCards(model)
  return (
    cards[Math.min(cards.length - 1, Math.max(0, getCardIndex(model) + delta))]
      ?.id ?? model.moving
  )
}

const getLaneStep = (model: Model, delta: number) => {
  const lane = getNeighbour(model, delta)
  return Match.value(model.lifted).pipe(
    Match.when(true, () => Msg.Moved({ lane: lane?.id ?? "" })),
    Match.orElse(() =>
      Msg.Selected({ card: lane?.cards[0]?.id ?? model.moving })
    )
  )
}

const MoveMenu = <M>(h: OpenTui.H<M>, look: Look, model: Model) =>
  VStackTui(h, look, {
    padX: "2",
    children: [
      TextTui(h, look, { tone: "muted", children: "Move to…" }),
      MenuPopupTui(h, look, {
        highlighted: getTarget(model),
        items: model.lanes.flatMap((lane, index) =>
          Match.value(index === getLaneIndex(model)).pipe(
            Match.when(true, () => []),
            Match.orElse(() => [
              {
                value: lane.id,
                label: lane.title,
                shortcut: String(index + 1)
              }
            ])
          )
        )
      })
    ]
  })

const LaneColumn = <M>(
  h: OpenTui.H<M>,
  look: Look,
  model: Model,
  lane: Lane,
  index: number
) =>
  StackItemTui(h, look, {
    even: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            padX: "2",
            children: [
              TextTui(h, look, {
                weight: "semibold",
                caps: true,
                children: lane.title
              }),
              TextTui(h, look, {
                tone: "muted",
                children: String(lane.cards.length)
              })
            ]
          }),
          SortableListTui(h, look, {
            label: lane.title,
            items: lane.cards,
            moving: model.moving
          }),
          ...Match.value(model.lifted && index === getLaneIndex(model)).pipe(
            Match.when(true, () => [MoveMenu(h, look, model)]),
            Match.orElse(() => [])
          )
        ]
      })
    ]
  })

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const count = model.lanes.reduce((sum, lane) => sum + lane.cards.length, 0)
  const label =
    getCards(model).find((card) => card.id === model.moving)?.label ?? ""
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              TextTui(h, look, {
                weight: "semibold",
                children: "Project board"
              }),
              TextTui(h, look, {
                tone: "muted",
                children: `${count} cards · ${model.lanes.length} lanes`
              })
            ]
          }),
          HStackTui(h, look, {
            gap: "2",
            align: "start",
            children: model.lanes.map((lane, index) =>
              LaneColumn(h, look, model, lane, index)
            )
          }),
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              TextTui(h, look, {
                tone: "muted",
                children: "←→ lane  ↑↓ card  space lift  m move  ctrl+c quit"
              }),
              TextTui(h, look, {
                tone: "accent",
                children: Match.value(model.lifted).pipe(
                  Match.when(true, () => `moving: ${label}`),
                  Match.orElse(() => `selected: ${label}`)
                )
              })
            ]
          })
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    Selected: ($, { card }) => $.evolve({ moving: card }),
    LiftToggled: ($) => $.evolve({ lifted: (lifted) => !lifted }),
    Moved: ($, { lane }) =>
      $.evolve({
        lanes: (lanes) => {
          const card = getCards($.model).find(
            (entry) => entry.id === $.model.moving
          )
          return Match.value(card).pipe(
            Match.when(undefined, () => lanes),
            Match.orElse((moved) =>
              lanes.map((entry) => {
                const cards = entry.cards.filter(
                  (other) => other.id !== moved.id
                )
                return Match.value(entry.id === lane).pipe(
                  Match.when(true, () => ({
                    ...entry,
                    cards: Array.append(cards, moved)
                  })),
                  Match.orElse(() => ({ ...entry, cards }))
                )
              })
            )
          )
        }
      })
  },
  subscriptions: ({ model }) => [
    OpenTuiSubscription.shortcuts([
      { key: "up", message: Msg.Selected({ card: getCardAt(model, -1) }) },
      { key: "down", message: Msg.Selected({ card: getCardAt(model, 1) }) },
      { key: "left", message: getLaneStep(model, -1) },
      { key: "right", message: getLaneStep(model, 1) },
      { key: "space", message: Msg.LiftToggled() },
      { key: "m", message: Msg.Moved({ lane: getTarget(model) }) },
      ...model.lanes.map((lane, index) => ({
        key: String(index + 1),
        message: Msg.Moved({ lane: lane.id })
      }))
    ])
  ],
  view
})
