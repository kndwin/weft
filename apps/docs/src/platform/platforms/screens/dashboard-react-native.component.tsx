import { AvatarReactNative } from "@weft/components/avatar-react-native"
import { MeterReactNative } from "@weft/components/meter-react-native"
import { ProgressReactNative } from "@weft/components/progress-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import { TabsReactNative } from "@weft/components/tabs-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import { ToggleGroupReactNative } from "@weft/components/toggle-group-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { Fragment, useState } from "react"
import { View } from "react-native"

const ranges = ["7d", "30d", "90d"] as const

type Range = (typeof ranges)[number]

type Tab = "all" | "mentions"

type Stat = {
  readonly label: string
  readonly value: string
  readonly delta: string
  readonly up: boolean
}

type Event = {
  readonly who: string
  readonly what: string
  readonly when: string
  readonly mention: boolean
}

const stats: ReadonlyArray<Stat> = [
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

const activity: ReadonlyArray<Event> = [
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
]

const rangeItems = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" }
]

const getEvents = (tab: Tab) => {
  if (tab === "mentions") {
    return activity.filter((event) => event.mention)
  }
  return activity
}

const pickRange = (current: Range, value: ReadonlyArray<string>) =>
  ranges.find((range) => range !== current && value.includes(range)) ?? current

const toTab = (value: string): Tab =>
  (value === "mentions" && "mentions") || "all"

const StatCard = ({
  look,
  stat
}: {
  readonly look: Look
  readonly stat: Stat
}) => (
  <View style={{ flexBasis: "47%", flexGrow: 1 }}>
    <SectionReactNative look={look} surface="card" pad="3" gap="1">
      <TextReactNative look={look} size="1" tone="muted">
        {stat.label}
      </TextReactNative>
      <TextReactNative look={look} size="5" weight="semibold">
        {stat.value}
      </TextReactNative>
      <TextReactNative
        look={look}
        size="1"
        tone={(stat.up && "accent") || "danger"}
      >
        {stat.delta}
      </TextReactNative>
    </SectionReactNative>
  </View>
)

const EventRow = ({
  look,
  event
}: {
  readonly look: Look
  readonly event: Event
}) => (
  <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
    <AvatarReactNative look={look} name={event.who} size="1" />
    <View style={{ flexDirection: "column", flexGrow: 1, flexShrink: 1 }}>
      <TextReactNative look={look} size="2" weight="medium">
        {event.who}
      </TextReactNative>
      <TextReactNative look={look} size="1" tone="muted">
        {event.what}
      </TextReactNative>
    </View>
    <TextReactNative look={look} size="1" tone="muted">
      {event.when}
    </TextReactNative>
  </View>
)

export const Dashboard = ({ look }: { readonly look: Look }) => {
  const [range, setRange] = useState<Range>("30d")
  const [tab, setTab] = useState<Tab>("all")
  return (
    <View style={{ flexDirection: "column", gap: 16 }}>
      <View style={{ flexDirection: "column", gap: 4 }}>
        <TextReactNative look={look} size="6" weight="semibold">
          Overview
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="muted">
          How the business is doing, at a glance.
        </TextReactNative>
      </View>
      <ToggleGroupReactNative
        look={look}
        label="Range"
        value={[range]}
        items={rangeItems}
        onValueChange={(value) => setRange(pickRange(range, value))}
      />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {stats.map((stat) => (
          <StatCard key={stat.label} look={look} stat={stat} />
        ))}
      </View>
      <SectionReactNative
        look={look}
        surface="card"
        pad="4"
        gap="4"
        title="Goals"
      >
        {goals.map((goal) => (
          <ProgressReactNative
            key={goal.label}
            look={look}
            label={goal.label}
            value={goal.value}
          />
        ))}
        <MeterReactNative
          look={look}
          label="Seats used"
          value={42}
          max={50}
          valueText="42 of 50"
        />
      </SectionReactNative>
      <SectionReactNative
        look={look}
        surface="card"
        pad="4"
        gap="3"
        title="Activity"
      >
        <TabsReactNative
          look={look}
          value={tab}
          tabs={[
            { value: "all", label: "All" },
            { value: "mentions", label: "Mentions" }
          ]}
          onValueChange={(value) => setTab(toTab(value))}
        />
        {getEvents(tab).map((event, index) => (
          <Fragment key={event.who}>
            {index > 0 && <SeparatorReactNative look={look} />}
            <EventRow look={look} event={event} />
          </Fragment>
        ))}
      </SectionReactNative>
    </View>
  )
}
