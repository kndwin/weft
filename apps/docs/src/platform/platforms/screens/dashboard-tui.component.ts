import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { AvatarTui } from "@weft/components/avatar-tui"
import { ButtonTui } from "@weft/components/button-tui"
import { MeterTui } from "@weft/components/meter-tui"
import { NavigationMenuTui } from "@weft/components/navigation-menu-tui"
import { ProgressTui } from "@weft/components/progress-tui"
import { SectionTui } from "@weft/components/section-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { TabsTui } from "@weft/components/tabs-tui"
import { TextTui } from "@weft/components/text-tui"
import { type Look, LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const ranges = ["7d", "30d", "90d"] as const

const tabs = ["all", "mentions"] as const

const Msg = UiSchema.TaggedEnum({
  PickedPreviousRange: {},
  PickedNextRange: {},
  SwitchedTab: {},
  Exported: {}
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
  tab: Schema.Literals(tabs),
  exported: Schema.Boolean
})

const Screen = OpenTui.component({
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
    { label: "Monthly revenue target", value: 74 },
    { label: "New sign-ups", value: 58 },
    { label: "Support replies under 1h", value: 91 }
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
  tab: "all",
  exported: false
}

const shiftRange = (range: typeof Model.Type.range, step: number) =>
  ranges[(ranges.indexOf(range) + step + ranges.length) % ranges.length] ??
  "30d"

const getEvents = (model: typeof Model.Type) =>
  Match.value(model.tab).pipe(
    Match.when("mentions", () =>
      model.activity.filter((event) => event.mention)
    ),
    Match.orElse(() => model.activity)
  )

const getTabSummary = (model: typeof Model.Type) =>
  Match.value(model.tab).pipe(
    Match.when(
      "mentions",
      () => `${getEvents(model).length} mentions in the last 24 hours`
    ),
    Match.orElse(() => `${getEvents(model).length} events in the last 24 hours`)
  )

const StatCard = <Msg>(h: OpenTui.H<Msg>, look: Look, stat: typeof Stat.Type) =>
  StackItemTui(h, look, {
    even: true,
    children: [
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
    ]
  })

const EventRow = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  event: typeof Event.Type
) =>
  HStackTui(h, look, {
    align: "start",
    gap: "2",
    children: [
      AvatarTui(h, look, { name: event.who, size: "1" }),
      StackItemTui(h, look, {
        grow: true,
        children: [
          TextTui(h, look, { weight: "semibold", children: event.who }),
          TextTui(h, look, { tone: "muted", children: event.what })
        ]
      }),
      TextTui(h, look, { tone: "muted", children: event.when })
    ]
  })

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          HStackTui(h, look, {
            justify: "between",
            children: [
              VStackTui(h, look, {
                children: [
                  TextTui(h, look, {
                    weight: "semibold",
                    children: "Overview"
                  }),
                  TextTui(h, look, {
                    tone: "muted",
                    children: "How the business is doing, at a glance."
                  })
                ]
              }),
              HStackTui(h, look, {
                gap: "4",
                children: [
                  NavigationMenuTui(h, look, {
                    label: "Range",
                    links: ranges.map((range) => ({
                      href: range,
                      label: range,
                      active: range === model.range
                    }))
                  }),
                  ButtonTui(h, look, {
                    label: Match.value(model.exported).pipe(
                      Match.when(true, () => "Exported"),
                      Match.orElse(() => "Export")
                    )
                  })
                ]
              })
            ]
          }),
          HStackTui(h, look, {
            align: "stretch",
            gap: "2",
            children: model.stats.map((stat) => StatCard(h, look, stat))
          }),
          HStackTui(h, look, {
            align: "stretch",
            gap: "2",
            children: [
              StackItemTui(h, look, {
                even: true,
                children: [
                  SectionTui(h, look, {
                    surface: "card",
                    pad: "3",
                    gap: "2",
                    title: "Goals",
                    children: [
                      ...model.goals.map((goal) =>
                        ProgressTui(h, look, {
                          label: goal.label,
                          value: goal.value
                        })
                      ),
                      MeterTui(h, look, {
                        label: "Seats used",
                        value: 42,
                        max: 50,
                        valueText: "42 of 50"
                      })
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
                    title: "Activity",
                    children: [
                      TabsTui(h, look, {
                        value: model.tab,
                        tabs: [
                          {
                            value: "all",
                            label: "All",
                            content: getTabSummary(model)
                          },
                          {
                            value: "mentions",
                            label: "Mentions",
                            content: getTabSummary(model)
                          }
                        ]
                      }),
                      ...getEvents(model).map((event) =>
                        EventRow(h, look, event)
                      )
                    ]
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
                children: "←→ range  tab activity  e export  ctrl+c quit"
              }),
              TextTui(h, look, { tone: "muted", children: "updated 09:41" })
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
    PickedPreviousRange: ($) =>
      $.evolve({ range: (range) => shiftRange(range, -1) }),
    PickedNextRange: ($) =>
      $.evolve({ range: (range) => shiftRange(range, 1) }),
    SwitchedTab: ($) =>
      $.evolve({
        tab: (tab) =>
          Match.value(tab).pipe(
            Match.when("all", () => "mentions" as const),
            Match.orElse(() => "all" as const)
          )
      }),
    Exported: ($) => $.evolve({ exported: true })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "left", message: Msg.PickedPreviousRange() },
      { key: "right", message: Msg.PickedNextRange() },
      { key: "tab", message: Msg.SwitchedTab() },
      { key: "e", message: Msg.Exported() }
    ])
  ],
  view
})
