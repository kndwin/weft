import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { AvatarNative } from "@weft/components/avatar-native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import {
  HStackNative,
  StackItemNative,
  VStackNative
} from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import { type Look, LookSchema } from "@weft/design-system/resolve-schema"
import { Array as Arr, Match, Option, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  Opened: { id: Schema.String },
  Archived: {},
  ToggledUnreadOnly: {}
})

const Message = Schema.Struct({
  id: Schema.String,
  from: Schema.String,
  subject: Schema.String,
  body: Schema.String,
  time: Schema.String,
  received: Schema.String,
  unread: Schema.Boolean
})

const Model = Schema.Struct({
  messages: Schema.Array(Message),
  opened: Schema.String,
  unreadOnly: Schema.Boolean,
  reply: Schema.String
})

const Screen = Native.component({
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
      received: "Today at 09:41",
      unread: false
    },
    {
      id: "2",
      from: "Alan Turing",
      subject: "Re: Q4 planning",
      body: "I moved the roadmap review to Friday so we can fold in the new usage numbers.",
      time: "08:15",
      received: "Today at 08:15",
      unread: true
    },
    {
      id: "3",
      from: "Katherine Johnson",
      subject: "Launch window numbers",
      body: "The trajectory checks out. Final numbers are attached for the launch review.",
      time: "Yesterday",
      received: "Yesterday",
      unread: false
    },
    {
      id: "4",
      from: "Margaret Hamilton",
      subject: "Release notes draft",
      body: "Here is the first draft of the release notes. Edits welcome before Monday.",
      time: "Mon",
      received: "Monday",
      unread: false
    }
  ],
  opened: "1",
  unreadOnly: false,
  reply: "Happy to, tomorrow at 10?"
}

const getVisible = (model: typeof Model.Type) =>
  Match.value(model.unreadOnly).pipe(
    Match.when(true, () => model.messages.filter((message) => message.unread)),
    Match.orElse(() => model.messages)
  )

const getUnreadCount = (model: typeof Model.Type) =>
  model.messages.filter((message) => message.unread).length

const Row = <Msg>(h: Native.H<Msg>, look: Look, message: typeof Message.Type) =>
  HStackNative(h, look, {
    gap: "3",
    padY: "1",
    children: [
      AvatarNative(h, look, { name: message.from, size: "2" }),
      StackItemNative(h, look, {
        even: true,
        children: [
          VStackNative(h, look, {
            gap: "1",
            children: [
              HStackNative(h, look, {
                align: "stretch",
                justify: "between",
                children: [
                  TextNative(h, look, {
                    size: "2",
                    weight: Match.value(message.unread).pipe(
                      Match.when(true, () => "semibold" as const),
                      Match.orElse(() => "regular" as const)
                    ),
                    children: message.from
                  }),
                  TextNative(h, look, {
                    size: "1",
                    tone: "muted",
                    children: message.time
                  })
                ]
              }),
              HStackNative(h, look, {
                align: "stretch",
                justify: "between",
                children: [
                  TextNative(h, look, {
                    size: "1",
                    tone: "muted",
                    children: message.subject
                  }),
                  TextNative(h, look, {
                    size: "1",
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
    ]
  })

const Reader = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  message: typeof Message.Type,
  reply: string,
  archive: Native.NoTextInput<Msg, unknown>
) => [
  HStackNative(h, look, {
    gap: "3",
    children: [
      AvatarNative(h, look, { name: message.from }),
      StackItemNative(h, look, {
        grow: true,
        children: [
          TextNative(h, look, { weight: "semibold", children: message.from }),
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            children: message.received
          })
        ]
      })
    ]
  }),
  TextNative(h, look, {
    size: "4",
    weight: "semibold",
    children: message.subject
  }),
  TextNative(h, look, { size: "2", children: message.body }),
  SeparatorNative(h, look),
  FieldNative(h, look, {
    label: `Reply to ${message.from}`,
    value: reply,
    focused: true
  }),
  HStackNative(h, look, {
    gap: "2",
    align: "stretch",
    justify: "end",
    children: [
      archive,
      ButtonNative(h, look, { tone: "primary", size: "1", label: "Send" })
    ]
  })
]

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return VStackNative(h, look, {
    gap: "4",
    children: [
      HStackNative(h, look, {
        align: "end",
        justify: "between",
        children: [
          TextNative(h, look, {
            size: "6",
            weight: "semibold",
            children: "Inbox"
          }),
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            children: `${getUnreadCount(model)} unread`
          })
        ]
      }),
      FieldNative(h, look, {
        value: "",
        placeholder: "Search sender or subject"
      }),
      h.view
        .on("press", () => Msg.ToggledUnreadOnly())
        .children(
          ToggleGroupNative(h, look, {
            label: "Show",
            size: "1",
            value: Match.value(model.unreadOnly).pipe(
              Match.when(true, () => ["unread"]),
              Match.orElse(() => [])
            ),
            items: [{ value: "unread", label: "Unread only" }]
          })
        ),
      SectionNative(h, look, {
        surface: "card",
        pad: "3",
        gap: "2",
        children: getVisible(model).flatMap((message, index) => [
          ...Match.value(index).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [SeparatorNative(h, look)])
          ),
          h.view
            .on("press", () => Msg.Opened({ id: message.id }))
            .children(Row(h, look, message))
        ])
      }),
      SectionNative(h, look, {
        surface: "card",
        pad: "4",
        gap: "3",
        children: Option.match(
          Arr.findFirst(
            model.messages,
            (message) => message.id === model.opened
          ),
          {
            onNone: () => [
              TextNative(h, look, {
                size: "2",
                tone: "muted",
                children: "No message open."
              })
            ],
            onSome: (message) =>
              Reader(
                h,
                look,
                message,
                model.reply,
                h.view
                  .on("press", () => Msg.Archived())
                  .children(
                    ButtonNative(h, look, {
                      tone: "danger",
                      size: "1",
                      label: "Archive"
                    })
                  )
              )
          }
        )
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    Opened: ($, { id }) =>
      $.evolve({
        opened: id,
        reply: Match.value(id === $.model.opened).pipe(
          Match.when(true, () => $.model.reply),
          Match.orElse(() => "")
        ),
        messages: (messages) =>
          messages.map((message) =>
            Match.value(message.id === id).pipe(
              Match.when(true, () => ({ ...message, unread: false })),
              Match.orElse(() => message)
            )
          )
      }),
    Archived: ($) => {
      const messages = $.model.messages.filter(
        (message) => message.id !== $.model.opened
      )
      return $.evolve({ messages, opened: messages[0]?.id ?? "", reply: "" })
    },
    ToggledUnreadOnly: ($) =>
      $.evolve({ unreadOnly: (unreadOnly) => !unreadOnly })
  },
  view
})
