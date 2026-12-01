import { UiSchema } from "@effect/ui"
import * as Native from "@effect/ui-native/Native"
import { AvatarNative } from "@weft/components/avatar-native"
import { MeterNative } from "@weft/components/meter-native"
import { ProgressNative } from "@weft/components/progress-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TabsNative } from "@weft/components/tabs-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import { type Look, LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const ranges = ["7d", "30d", "90d"] as const

const tabs = ["all", "mentions"] as const

const Msg = UiSchema.TaggedEnum({
  PickedNextRange: {},
  SwitchedTab: {}
})

const Stat = Schema.Struct({
  label: Schema.String,
  value: Schema.String,
  delta: Schema.String,
  up: Schema.Boolean
})

const Goal = Schema.Struct({ label: Schema.String, value: Schema.Number })

const Event = Schema.Struct({
  who: Schema.String,
  what: Schema.String,
  when: Schema.String,
  mention: Schema.Boolean
})

const Model = Schema.Struct({
  stats: Schema.Array(Stat),
  goals: Schema.Array(Goal),
  activity: Schema.Array(Event),
  range: Schema.Literals(ranges),
  tab: Schema.Literals(tabs)
})

const Screen = Native.component({
  name: "DashboardScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  stats: [
    { label: "Revenue", value: "$54,120", delta: "+11.6%", up: true },
    { label: "Active users", value: "9,860", delta: "+6.1%", up: true },
    { label: "Conversion", value: "3.1%", delta: "+0.4%", up: true },
    { label: "Churn", value: "1.2%", delta: "+0.2%", up: false }
  ],
  goals: [
    { label: "Monthly revenue", value: 74 },
    { label: "New sign-ups", value: 58 },
    { label: "Replies under 1h", value: 91 }
  ],
  activity: [
    {
      who: "Grace Hopper",
      what: "upgraded to the Team plan",
      when: "2m",
      mention: false
    },
    {
      who: "Alan Turing",
      what: "mentioned you in Q4 planning",
      when: "18m",
      mention: true
    },
    {
      who: "Katherine Johnson",
      what: "invited 3 teammates",
      when: "1h",
      mention: false
    },
    {
      who: "Margaret Hamilton",
      what: "mentioned you in Release notes",
      when: "3h",
      mention: true
    }
  ],
  range: "30d",
  tab: "all"
}

const getEvents = (model: typeof Model.Type) =>
  Match.value(model.tab).pipe(
    Match.when("mentions", () =>
      model.activity.filter((event) => event.mention)
    ),
    Match.orElse(() => model.activity)
  )

const StatCard = <Msg>(h: Native.H<Msg>, look: Look, stat: typeof Stat.Type) =>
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

const EventRow = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  event: typeof Event.Type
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

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return h.view.style({ flexDirection: "column", gap: 16 }).children(
    h.view.style({ flexDirection: "column", gap: 4 }).children(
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
    h.view
      .on("press", () => Msg.PickedNextRange())
      .children(
        ToggleGroupNative(h, look, {
          label: "Range",
          value: [model.range],
          items: [
            { value: "7d", label: "7 days" },
            { value: "30d", label: "30 days" },
            { value: "90d", label: "90 days" }
          ]
        })
      ),
    h.view
      .style({ flexDirection: "row", flexWrap: "wrap", gap: 12 })
      .children(...model.stats.map((stat) => StatCard(h, look, stat))),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      gap: "4",
      title: "Goals",
      children: [
        ...model.goals.map((goal) =>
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
        h.view
          .on("press", () => Msg.SwitchedTab())
          .children(
            TabsNative(h, look, {
              value: model.tab,
              tabs: [
                { value: "all", label: "All" },
                { value: "mentions", label: "Mentions" }
              ]
            })
          ),
        ...getEvents(model).flatMap((event, index) => [
          ...Match.value(index).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [SeparatorNative(h, look)])
          ),
          EventRow(h, look, event)
        ])
      ]
    })
  )
})

export default Screen.make({
  init: () => initial,
  update: {
    PickedNextRange: ($) =>
      $.evolve({
        range: (range) =>
          ranges[(ranges.indexOf(range) + 1) % ranges.length] ?? "30d"
      }),
    SwitchedTab: ($) =>
      $.evolve({
        tab: (tab) =>
          Match.value(tab).pipe(
            Match.when("all", () => "mentions" as const),
            Match.orElse(() => "all" as const)
          )
      })
  },
  view
})
