import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { AvatarTui } from "@weft/components/avatar-tui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { NavigationMenuTui } from "@weft/components/navigation-menu-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { TextTui } from "@weft/components/text-tui"
import { type Look, LookSchema } from "@weft/design-system/resolve-schema"
import { Array as Arr, Match, Option, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  SelectedNext: {},
  SelectedPrevious: {},
  Opened: {},
  Archived: {}
})

const Message = Schema.Struct({
  id: Schema.String,
  from: Schema.String,
  subject: Schema.String,
  body: Schema.String,
  time: Schema.String,
  unread: Schema.Boolean
})

const Model = Schema.Struct({
  messages: Schema.Array(Message),
  selected: Schema.String,
  opened: Schema.String,
  reply: Schema.String
})

const Screen = OpenTui.component({
  name: "InboxScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  messages: [
    {
      id: "1",
      from: "Grace Hopper",
      subject: "Compiler review on Thursday",
      body: "Could you look over the new parser before Thursday? I left notes on the error recovery path.",
      time: "09:41",
      unread: false
    },
    {
      id: "2",
      from: "Alan Turing",
      subject: "Re: Q4 planning",
      body: "I moved the roadmap review to Friday so we can fold in the new usage numbers.",
      time: "08:15",
      unread: true
    },
    {
      id: "3",
      from: "Katherine Johnson",
      subject: "Launch window numbers",
      body: "The trajectory checks out. Final numbers are attached for the launch review.",
      time: "Yesterday",
      unread: false
    },
    {
      id: "4",
      from: "Margaret Hamilton",
      subject: "Release notes draft",
      body: "Here is the first draft of the release notes. Edits welcome before Monday.",
      time: "Mon",
      unread: false
    }
  ],
  selected: "1",
  opened: "1",
  reply: "Happy to, tomorrow at 10?"
}

const moveSelection = (model: typeof Model.Type, step: number) => {
  const ids = model.messages.map((message) => message.id)
  const index = ids.indexOf(model.selected) + step
  return ids[Math.min(Math.max(index, 0), ids.length - 1)] ?? model.selected
}

const getUnreadCount = (model: typeof Model.Type) =>
  model.messages.filter((message) => message.unread).length

const Row = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  message: typeof Message.Type,
  selected: boolean
) =>
  HStackTui(h, look, {
    gap: "2",
    align: "stretch",
    children: [
      TextTui(h, look, {
        tone: "accent",
        weight: "semibold",
        children: Match.value(selected).pipe(
          Match.when(true, () => "▌"),
          Match.orElse(() => " ")
        )
      }),
      StackItemTui(h, look, {
        grow: true,
        children: [
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              TextTui(h, look, {
                weight: Match.value(message.unread).pipe(
                  Match.when(true, () => "semibold" as const),
                  Match.orElse(() => "regular" as const)
                ),
                children: message.from
              }),
              TextTui(h, look, { tone: "muted", children: message.time })
            ]
          }),
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              TextTui(h, look, { tone: "muted", children: message.subject }),
              TextTui(h, look, {
                tone: "accent",
                children: Match.value(message.unread).pipe(
                  Match.when(true, () => "●"),
                  Match.orElse(() => " ")
                )
              })
            ]
          })
        ]
      })
    ]
  })

const Reader = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  message: typeof Message.Type,
  reply: string
) => [
  HStackTui(h, look, {
    gap: "2",
    children: [
      AvatarTui(h, look, { name: message.from, size: "1" }),
      StackItemTui(h, look, {
        grow: true,
        children: [
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              TextTui(h, look, { weight: "semibold", children: message.from }),
              TextTui(h, look, { tone: "muted", children: message.time })
            ]
          })
        ]
      })
    ]
  }),
  TextTui(h, look, { weight: "semibold", children: message.subject }),
  TextTui(h, look, { children: message.body }),
  SeparatorTui(h, look),
  FieldTui(h, look, {
    label: `Reply to ${message.from}`,
    value: reply,
    focused: true
  }),
  HStackTui(h, look, {
    gap: "2",
    align: "stretch",
    justify: "end",
    children: [
      ButtonTui(h, look, { tone: "ghost", label: "Mark unread" }),
      ButtonTui(h, look, { tone: "danger", label: "Archive" }),
      ButtonTui(h, look, { tone: "primary", label: "Send" })
    ]
  })
]

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          HStackTui(h, look, {
            gap: "2",
            align: "start",
            children: [
              StackItemTui(h, look, {
                size: "panel",
                children: [
                  SectionTui(h, look, {
                    surface: "card",
                    pad: "3",
                    gap: "2",
                    children: [
                      HStackTui(h, look, {
                        align: "stretch",
                        justify: "between",
                        children: [
                          TextTui(h, look, {
                            weight: "semibold",
                            children: "Inbox"
                          }),
                          TextTui(h, look, {
                            tone: "muted",
                            children: `${getUnreadCount(model)} unread`
                          })
                        ]
                      }),
                      FieldTui(h, look, {
                        value: "",
                        placeholder: "/ sender or subject"
                      }),
                      NavigationMenuTui(h, look, {
                        label: "Show",
                        links: [
                          { href: "all", label: "All", active: true },
                          { href: "unread", label: "Unread only" }
                        ]
                      }),
                      ...model.messages.map((message) =>
                        Row(h, look, message, message.id === model.selected)
                      )
                    ]
                  })
                ]
              }),
              StackItemTui(h, look, {
                even: true,
                children: [
                  SectionTui(h, look, {
                    surface: "card",
                    pad: "3",
                    gap: "2",
                    children: Option.match(
                      Arr.findFirst(
                        model.messages,
                        (message) => message.id === model.opened
                      ),
                      {
                        onNone: () => [
                          TextTui(h, look, {
                            tone: "muted",
                            children: "No message open."
                          })
                        ],
                        onSome: (message) =>
                          Reader(h, look, message, model.reply)
                      }
                    )
                  })
                ]
              })
            ]
          }),
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              TextTui(h, look, {
                tone: "muted",
                children: "j/k move  ⏎ open  a archive  ctrl+c quit"
              }),
              TextTui(h, look, {
                tone: "muted",
                children: `${model.messages.length} messages`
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
    SelectedNext: ($) => $.evolve({ selected: moveSelection($.model, 1) }),
    SelectedPrevious: ($) => $.evolve({ selected: moveSelection($.model, -1) }),
    Opened: ($) =>
      $.evolve({
        opened: $.model.selected,
        reply: Match.value($.model.selected === $.model.opened).pipe(
          Match.when(true, () => $.model.reply),
          Match.orElse(() => "")
        ),
        messages: (messages) =>
          messages.map((message) =>
            Match.value(message.id === $.model.selected).pipe(
              Match.when(true, () => ({ ...message, unread: false })),
              Match.orElse(() => message)
            )
          )
      }),
    Archived: ($) => {
      const messages = $.model.messages.filter(
        (message) => message.id !== $.model.opened
      )
      const next = messages[0]?.id ?? ""
      return $.evolve({
        messages,
        opened: next,
        selected: next,
        reply: ""
      })
    }
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "j", message: Msg.SelectedNext() },
      { key: "down", message: Msg.SelectedNext() },
      { key: "k", message: Msg.SelectedPrevious() },
      { key: "up", message: Msg.SelectedPrevious() },
      { key: "return", message: Msg.Opened() },
      { key: "a", message: Msg.Archived() }
    ])
  ],
  view
})
