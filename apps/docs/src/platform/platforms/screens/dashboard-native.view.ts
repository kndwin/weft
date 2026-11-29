import type * as UiNative from "@effect/ui-native/Native"
import { AvatarNative } from "@weft/components/avatar-native"
import { MeterNative } from "@weft/components/meter-native"
import { ProgressNative } from "@weft/components/progress-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TabsNative } from "@weft/components/tabs-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const stats = [
  { label: "Revenue", value: "$54,120", delta: "+11.6%", up: true },
  { label: "Active users", value: "9,860", delta: "+6.1%", up: true },
  { label: "Conversion", value: "3.1%", delta: "+0.4%", up: true },
  { label: "Churn", value: "1.2%", delta: "+0.2%", up: false }
]

const goals = [
  { label: "Monthly revenue", value: 74 },
  { label: "New sign-ups", value: 58 },
  { label: "Replies under 1h", value: 91 }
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
  h: UiNative.H<Msg>,
  look: Look,
  stat: (typeof stats)[number]
) =>
  h.view.style({ flexBasis: "47%", flexGrow: 1 }).children(
    SectionNative(h, look, {
      surface: "card",
      pad: "3",
      gap: "1",
      children: [
        TextNative(h, look, { size: "1", tone: "muted", children: stat.label }),
        TextNative(h, look, {
          size: "5",
          weight: "semibold",
          children: stat.value
        }),
        TextNative(h, look, {
          size: "1",
          tone: Match.value(stat.up).pipe(
            Match.when(true, () => "accent" as const),
            Match.orElse(() => "danger" as const)
          ),
          children: stat.delta
        })
      ]
    })
  )

const Event = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  event: (typeof activity)[number]
) =>
  h.view
    .style({ flexDirection: "row", gap: 12, alignItems: "center" })
    .children(
      AvatarNative(h, look, { name: event.who, size: "1" }),
      h.view
        .style({ flexDirection: "column", flexGrow: 1, flexShrink: 1 })
        .children(
          TextNative(h, look, {
            size: "2",
            weight: "medium",
            children: event.who
          }),
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            children: event.what
          })
        ),
      TextNative(h, look, { size: "1", tone: "muted", children: event.when })
    )

export const DashboardNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 16 }).children(
    h.view
      .style({ flexDirection: "column", gap: 4 })
      .children(
        TextNative(h, look, {
          size: "6",
          weight: "semibold",
          children: "Overview"
        }),
        TextNative(h, look, {
          size: "2",
          tone: "muted",
          children: "How the business is doing, at a glance."
        })
      ),
    ToggleGroupNative(h, look, {
      label: "Range",
      value: ["30d"],
      items: [
        { value: "7d", label: "7 days" },
        { value: "30d", label: "30 days" },
        { value: "90d", label: "90 days" }
      ]
    }),
    h.view
      .style({ flexDirection: "row", flexWrap: "wrap", gap: 12 })
      .children(...stats.map((stat) => Stat(h, look, stat))),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      gap: "4",
      title: "Goals",
      children: [
        ...goals.map((goal) =>
          ProgressNative(h, look, { label: goal.label, value: goal.value })
        ),
        MeterNative(h, look, {
          label: "Seats used",
          value: 42,
          max: 50,
          valueText: "42 of 50"
        })
      ]
    }),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      gap: "3",
      title: "Activity",
      children: [
        TabsNative(h, look, {
          value: "all",
          tabs: [
            { value: "all", label: "All" },
            { value: "mentions", label: "Mentions" }
          ]
        }),
        ...activity.flatMap((event, index) => [
          ...Match.value(index).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [SeparatorNative(h, look)])
          ),
          Event(h, look, event)
        ])
      ]
    })
  )
