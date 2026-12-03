import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { MenuNative } from "@weft/components/menu-native"
import { SortableListNative } from "@weft/components/sortable-list-native"
import { HStackNative, VStackNative } from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Array, Match, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  Selected: { card: Schema.String },
  MenuToggled: {},
  Moved: { lane: Schema.String }
})

type Msg = typeof Msg.Type

const Card = Schema.Struct({ id: Schema.String, label: Schema.String })

const Lane = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  cards: Schema.Array(Card)
})

const Model = Schema.Struct({
  lanes: Schema.Array(Lane),
  moving: Schema.String,
  menuOpen: Schema.Boolean
})

type Model = typeof Model.Type

type Lane = typeof Lane.Type

const Screen = Native.component({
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
  menuOpen: true
}

const getLaneIndex = (model: Model) =>
  Math.max(
    0,
    model.lanes.findIndex((lane) =>
      lane.cards.some((card) => card.id === model.moving)
    )
  )

const getTarget = (model: Model) =>
  model.lanes[(getLaneIndex(model) + 1) % model.lanes.length]?.id ?? ""

const getNextCard = (model: Model, lane: Lane) =>
  lane.cards[
    (lane.cards.findIndex((card) => card.id === model.moving) + 1) %
      Math.max(1, lane.cards.length)
  ]?.id ?? model.moving

const MoveMenu = (h: Native.H<Msg>, look: Look, model: Model) => {
  const label =
    model.lanes
      .flatMap((lane) => lane.cards)
      .find((card) => card.id === model.moving)?.label ?? ""
  return MenuNative(h, look, {
    trigger: `Move “${label}”`,
    open: model.menuOpen,
    highlighted: getTarget(model),
    onToggle: Msg.MenuToggled(),
    onPick: (lane) => Msg.Moved({ lane }),
    items: model.lanes.flatMap((lane, index) =>
      Match.value(index === getLaneIndex(model)).pipe(
        Match.when(true, () => []),
        Match.orElse(() => [{ value: lane.id, label: lane.title }])
      )
    )
  })
}

const LaneColumn = (
  h: Native.H<Msg>,
  look: Look,
  model: Model,
  lane: Lane,
  index: number
) =>
  VStackNative(h, look, {
    gap: "2",
    children: [
      HStackNative(h, look, {
        align: "stretch",
        justify: "between",
        padX: "1",
        children: [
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
        ]
      }),
      h.view
        .on("press", () => Msg.Selected({ card: getNextCard(model, lane) }))
        .children(
          SortableListNative(h, look, {
            label: lane.title,
            items: lane.cards,
            moving: model.moving
          })
        ),
      ...Match.value(index === getLaneIndex(model)).pipe(
        Match.when(true, () => [MoveMenu(h, look, model)]),
        Match.orElse(() => [])
      )
    ]
  })

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const count = model.lanes.reduce((sum, lane) => sum + lane.cards.length, 0)
  return VStackNative(h, look, {
    gap: "6",
    children: [
      VStackNative(h, look, {
        gap: "1",
        children: [
          TextNative(h, look, {
            size: "6",
            weight: "semibold",
            children: "Project board"
          }),
          TextNative(h, look, {
            size: "2",
            tone: "muted",
            children: `${count} cards across ${model.lanes.length} lanes`
          })
        ]
      }),
      ...model.lanes.map((lane, index) =>
        LaneColumn(h, look, model, lane, index)
      )
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    Selected: ($, { card }) => $.evolve({ moving: card }),
    MenuToggled: ($) => $.evolve({ menuOpen: (open) => !open }),
    Moved: ($, { lane }) =>
      $.evolve({
        menuOpen: false,
        lanes: (lanes) => {
          const card = lanes
            .flatMap((entry) => entry.cards)
            .find((entry) => entry.id === $.model.moving)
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
  view
})
