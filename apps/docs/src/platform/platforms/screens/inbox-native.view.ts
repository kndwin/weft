import type * as UiNative from "@effect/ui-native/Native"
import { AvatarNative } from "@weft/components/avatar-native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const messages = [
  {
    id: "1",
    from: "Grace Hopper",
    subject: "Compiler review on Thursday",
    time: "09:41",
    unread: false
  },
  {
    id: "2",
    from: "Alan Turing",
    subject: "Re: Q4 planning",
    time: "08:15",
    unread: true
  },
  {
    id: "3",
    from: "Katherine Johnson",
    subject: "Launch window numbers",
    time: "Yesterday",
    unread: false
  },
  {
    id: "4",
    from: "Margaret Hamilton",
    subject: "Release notes draft",
    time: "Mon",
    unread: false
  }
]

const Row = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  message: (typeof messages)[number]
) =>
  h.view
    .style({
      flexDirection: "row",
      gap: 12,
      alignItems: "center",
      paddingVertical: 2
    })
    .children(
      AvatarNative(h, look, { name: message.from, size: "2" }),
      h.view
        .style({ flexDirection: "column", flexGrow: 1, flexShrink: 1, gap: 2 })
        .children(
          h.view
            .style({ flexDirection: "row", justifyContent: "space-between" })
            .children(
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
            ),
          h.view
            .style({ flexDirection: "row", justifyContent: "space-between" })
            .children(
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
            )
        )
    )

export const InboxNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 16 }).children(
    h.view
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end"
      })
      .children(
        TextNative(h, look, {
          size: "6",
          weight: "semibold",
          children: "Inbox"
        }),
        TextNative(h, look, { size: "1", tone: "muted", children: "1 unread" })
      ),
    FieldNative(h, look, {
      value: "",
      placeholder: "Search sender or subject"
    }),
    ToggleGroupNative(h, look, {
      label: "Show",
      size: "1",
      value: [],
      items: [{ value: "unread", label: "Unread only" }]
    }),
    SectionNative(h, look, {
      surface: "card",
      pad: "3",
      gap: "2",
      children: messages.flatMap((message, index) => [
        ...Match.value(index).pipe(
          Match.when(0, () => []),
          Match.orElse(() => [SeparatorNative(h, look)])
        ),
        Row(h, look, message)
      ])
    }),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      gap: "3",
      children: [
        h.view
          .style({ flexDirection: "row", gap: 12, alignItems: "center" })
          .children(
            AvatarNative(h, look, { name: "Grace Hopper" }),
            h.view
              .style({ flexDirection: "column", flexGrow: 1 })
              .children(
                TextNative(h, look, {
                  weight: "semibold",
                  children: "Grace Hopper"
                }),
                TextNative(h, look, {
                  size: "1",
                  tone: "muted",
                  children: "Today at 09:41"
                })
              )
          ),
        TextNative(h, look, {
          size: "4",
          weight: "semibold",
          children: "Compiler review on Thursday"
        }),
        TextNative(h, look, {
          size: "2",
          children:
            "Could you look over the new parser before Thursday? I left notes on the error recovery path."
        }),
        SeparatorNative(h, look),
        FieldNative(h, look, {
          label: "Reply to Grace Hopper",
          value: "Happy to, tomorrow at 10?",
          focused: true
        }),
        h.view
          .style({ flexDirection: "row", gap: 8, justifyContent: "flex-end" })
          .children(
            ButtonNative(h, look, {
              tone: "danger",
              size: "1",
              label: "Archive"
            }),
            ButtonNative(h, look, { tone: "primary", size: "1", label: "Send" })
          )
      ]
    })
  )
