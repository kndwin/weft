import type { OpenTui } from "@effect/ui-opentui"
import { AvatarTui } from "@weft/components/avatar-tui"
import { ButtonTui } from "@weft/components/button-tui"
import { MeterTui } from "@weft/components/meter-tui"
import { NavigationMenuTui } from "@weft/components/navigation-menu-tui"
import { ProgressTui } from "@weft/components/progress-tui"
import { SectionTui } from "@weft/components/section-tui"
import { TabsTui } from "@weft/components/tabs-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const stats = [
  { label: "Revenue", value: "$54,120", delta: "+11.6%", up: true },
  { label: "Active users", value: "9,860", delta: "+6.1%", up: true },
  { label: "Conversion", value: "3.1%", delta: "+0.4%", up: true },
  { label: "Churn", value: "1.2%", delta: "+0.2%", up: false }
]

const goals = [
  { label: "Monthly revenue target", value: 74 },
  { label: "New sign-ups", value: 58 },
  { label: "Support replies under 1h", value: 91 }
]

const activity = [
  { who: "Grace Hopper", what: "upgraded to the Team plan", when: "2m" },
  { who: "Alan Turing", what: "mentioned you in Q4 planning", when: "18m" },
  { who: "Katherine Johnson", what: "invited 3 teammates", when: "1h" },
  {
    who: "Margaret Hamilton",
    what: "mentioned you in Release notes",
    when: "3h"
  }
]

const Stat = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  stat: (typeof stats)[number]
) =>
  h.box.style({ flexGrow: 1, flexBasis: 0 }).children(
    SectionTui(h, look, {
      surface: "card",
      pad: "3",
      children: [
        TextTui(h, look, { tone: "muted", children: stat.label }),
        TextTui(h, look, { weight: "semibold", children: stat.value }),
        TextTui(h, look, {
          tone: Match.value(stat.up).pipe(
            Match.when(true, () => "accent" as const),
            Match.orElse(() => "danger" as const)
          ),
          children: `${stat.delta} vs prev`
        })
      ]
    })
  )

const Event = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  event: (typeof activity)[number]
) =>
  h.box
    .style({ flexDirection: "row", gap: 1, alignItems: "flex-start" })
    .children(
      AvatarTui(h, look, { name: event.who, size: "1" }),
      h.box
        .style({ flexDirection: "column", flexGrow: 1 })
        .children(
          TextTui(h, look, { weight: "semibold", children: event.who }),
          TextTui(h, look, { tone: "muted", children: event.what })
        ),
      TextTui(h, look, { tone: "muted", children: event.when })
    )

export const DashboardTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", gap: 1, width: "100%" }).children(
    h.box
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      })
      .children(
        h.box
          .style({ flexDirection: "column" })
          .children(
            TextTui(h, look, { weight: "semibold", children: "Overview" }),
            TextTui(h, look, {
              tone: "muted",
              children: "How the business is doing, at a glance."
            })
          ),
        h.box
          .style({ flexDirection: "row", gap: 2, alignItems: "center" })
          .children(
            NavigationMenuTui(h, look, {
              label: "Range",
              links: [
                { href: "7d", label: "7d" },
                { href: "30d", label: "30d", active: true },
                { href: "90d", label: "90d" }
              ]
            }),
            ButtonTui(h, look, { label: "Export" })
          )
      ),
    h.box
      .style({ flexDirection: "row", gap: 1 })
      .children(...stats.map((stat) => Stat(h, look, stat))),
    h.box
      .style({ flexDirection: "row", gap: 1, alignItems: "stretch" })
      .children(
        h.box.style({ flexGrow: 1, flexBasis: 0 }).children(
          SectionTui(h, look, {
            surface: "card",
            pad: "3",
            gap: "2",
            title: "Goals",
            children: [
              ...goals.map((goal) =>
                ProgressTui(h, look, { label: goal.label, value: goal.value })
              ),
              MeterTui(h, look, {
                label: "Seats used",
                value: 42,
                max: 50,
                valueText: "42 of 50"
              })
            ]
          })
        ),
        h.box.style({ flexGrow: 1, flexBasis: 0 }).children(
          SectionTui(h, look, {
            surface: "card",
            pad: "3",
            gap: "2",
            title: "Activity",
            children: [
              TabsTui(h, look, {
                value: "all",
                tabs: [
                  {
                    value: "all",
                    label: "All",
                    content: "4 events in the last 24 hours"
                  },
                  { value: "mentions", label: "Mentions" }
                ]
              }),
              ...activity.map((event) => Event(h, look, event))
            ]
          })
        )
      ),
    h.box
      .style({ flexDirection: "row", justifyContent: "space-between" })
      .children(
        TextTui(h, look, {
          tone: "muted",
          children: "←→ range  tab pane  e export  q quit"
        }),
        TextTui(h, look, { tone: "muted", children: "updated 09:41" })
      )
  )
