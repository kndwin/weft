import type { OpenTui } from "@effect/ui-opentui"
import { AvatarTui } from "@weft/components/avatar-tui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { NavigationMenuTui } from "@weft/components/navigation-menu-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { TextTui } from "@weft/components/text-tui"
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

const selected = "1"

const Row = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  message: (typeof messages)[number]
) =>
  h.box.style({ flexDirection: "row", gap: 1 }).children(
    TextTui(h, look, {
      tone: "accent",
      weight: "semibold",
      children: Match.value(message.id === selected).pipe(
        Match.when(true, () => "▌"),
        Match.orElse(() => " ")
      )
    }),
    h.box.style({ flexDirection: "column", flexGrow: 1 }).children(
      h.box
        .style({ flexDirection: "row", justifyContent: "space-between" })
        .children(
          TextTui(h, look, {
            weight: Match.value(message.unread).pipe(
              Match.when(true, () => "semibold" as const),
              Match.orElse(() => "regular" as const)
            ),
            children: message.from
          }),
          TextTui(h, look, { tone: "muted", children: message.time })
        ),
      h.box
        .style({ flexDirection: "row", justifyContent: "space-between" })
        .children(
          TextTui(h, look, { tone: "muted", children: message.subject }),
          TextTui(h, look, {
            tone: "accent",
            children: Match.value(message.unread).pipe(
              Match.when(true, () => "●"),
              Match.orElse(() => " ")
            )
          })
        )
    )
  )

export const InboxTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", gap: 1, width: "100%" }).children(
    h.box
      .style({ flexDirection: "row", gap: 1, alignItems: "flex-start" })
      .children(
        h.box.style({ width: 36, flexShrink: 0 }).children(
          SectionTui(h, look, {
            surface: "card",
            pad: "3",
            gap: "2",
            children: [
              h.box
                .style({
                  flexDirection: "row",
                  justifyContent: "space-between"
                })
                .children(
                  TextTui(h, look, { weight: "semibold", children: "Inbox" }),
                  TextTui(h, look, { tone: "muted", children: "1 unread" })
                ),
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
              ...messages.map((message) => Row(h, look, message))
            ]
          })
        ),
        h.box.style({ flexGrow: 1, flexBasis: 0 }).children(
          SectionTui(h, look, {
            surface: "card",
            pad: "3",
            gap: "2",
            children: [
              h.box
                .style({ flexDirection: "row", gap: 1, alignItems: "center" })
                .children(
                  AvatarTui(h, look, { name: "Grace Hopper", size: "1" }),
                  h.box
                    .style({
                      flexDirection: "row",
                      flexGrow: 1,
                      justifyContent: "space-between"
                    })
                    .children(
                      TextTui(h, look, {
                        weight: "semibold",
                        children: "Grace Hopper"
                      }),
                      TextTui(h, look, { tone: "muted", children: "09:41" })
                    )
                ),
              TextTui(h, look, {
                weight: "semibold",
                children: "Compiler review on Thursday"
              }),
              TextTui(h, look, {
                children:
                  "Could you look over the new parser before Thursday? I left notes on the error recovery path."
              }),
              SeparatorTui(h, look),
              FieldTui(h, look, {
                label: "Reply to Grace Hopper",
                value: "Happy to, tomorrow at 10?",
                focused: true
              }),
              h.box
                .style({
                  flexDirection: "row",
                  gap: 1,
                  justifyContent: "flex-end"
                })
                .children(
                  ButtonTui(h, look, { tone: "ghost", label: "Mark unread" }),
                  ButtonTui(h, look, { tone: "danger", label: "Archive" }),
                  ButtonTui(h, look, { tone: "primary", label: "Send" })
                )
            ]
          })
        )
      ),
    h.box
      .style({ flexDirection: "row", justifyContent: "space-between" })
      .children(
        TextTui(h, look, {
          tone: "muted",
          children: "j/k move  ⏎ open  r reply  a archive  / search"
        }),
        TextTui(h, look, { tone: "muted", children: "4 messages" })
      )
  )
