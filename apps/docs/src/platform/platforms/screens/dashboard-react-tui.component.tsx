import { useKeyboard } from "@opentui/react"
import { AvatarReactTui } from "@weft/components/avatar-react-tui"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { MeterReactTui } from "@weft/components/meter-react-tui"
import { NavigationMenuReactTui } from "@weft/components/navigation-menu-react-tui"
import { ProgressReactTui } from "@weft/components/progress-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { TabsReactTui } from "@weft/components/tabs-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

const ranges = ["7d", "30d", "90d"] as const

type Range = (typeof ranges)[number]

type Tab = "all" | "mentions"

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

type Stat = (typeof stats)[number]

type Event = (typeof activity)[number]

const otherTab: Record<Tab, Tab> = { all: "mentions", mentions: "all" }

const shiftRange = (range: Range, step: number) =>
  ranges[(ranges.indexOf(range) + step + ranges.length) % ranges.length] ??
  "30d"

const getEvents = (tab: Tab) => {
  if (tab === "mentions") {
    return activity.filter((event) => event.mention)
  }
  return activity
}

const getTabSummary = (tab: Tab) =>
  `${getEvents(tab).length} ${(tab === "mentions" && "mentions") || "events"} in the last 24 hours`

const StatCard = ({
  look,
  stat
}: {
  readonly look: Look
  readonly stat: Stat
}) => (
  <StackItemReactTui look={look} even>
    <SectionReactTui look={look} surface="card" pad="3">
      <TextReactTui look={look} tone="muted">
        {stat.label}
      </TextReactTui>
      <TextReactTui look={look} weight="semibold">
        {stat.value}
      </TextReactTui>
      <TextReactTui look={look} tone={(stat.up && "accent") || "danger"}>
        {`${stat.delta} vs prev`}
      </TextReactTui>
    </SectionReactTui>
  </StackItemReactTui>
)

const EventRow = ({
  look,
  event
}: {
  readonly look: Look
  readonly event: Event
}) => (
  <HStackReactTui look={look} align="start" gap="2">
    <AvatarReactTui look={look} name={event.who} size="1" />
    <StackItemReactTui look={look} grow>
      <TextReactTui look={look} weight="semibold">
        {event.who}
      </TextReactTui>
      <TextReactTui look={look} tone="muted">
        {event.what}
      </TextReactTui>
    </StackItemReactTui>
    <TextReactTui look={look} tone="muted">
      {event.when}
    </TextReactTui>
  </HStackReactTui>
)

export const Dashboard = ({ look }: { readonly look: Look }) => {
  const [range, setRange] = useState<Range>("30d")
  const [tab, setTab] = useState<Tab>("all")
  const [exported, setExported] = useState(false)
  useKeyboard((key) => {
    if (key.name === "left") {
      setRange((current) => shiftRange(current, -1))
    }
    if (key.name === "right") {
      setRange((current) => shiftRange(current, 1))
    }
    if (key.name === "tab") {
      setTab((current) => otherTab[current])
    }
    if (key.name === "e") {
      setExported(true)
    }
  })
  return (
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} gap="2">
        <HStackReactTui look={look} justify="between">
          <VStackReactTui look={look}>
            <TextReactTui look={look} weight="semibold">
              Overview
            </TextReactTui>
            <TextReactTui look={look} tone="muted">
              How the business is doing, at a glance.
            </TextReactTui>
          </VStackReactTui>
          <HStackReactTui look={look} gap="4">
            <NavigationMenuReactTui
              look={look}
              label="Range"
              links={ranges.map((item) => ({
                href: item,
                label: item,
                active: item === range
              }))}
            />
            <ButtonReactTui
              look={look}
              label={(exported && "Exported") || "Export"}
            />
          </HStackReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} align="stretch" gap="2">
          {stats.map((stat) => (
            <StatCard key={stat.label} look={look} stat={stat} />
          ))}
        </HStackReactTui>
        <HStackReactTui look={look} align="stretch" gap="2">
          <StackItemReactTui look={look} even>
            <SectionReactTui
              look={look}
              surface="card"
              pad="3"
              gap="2"
              title="Goals"
            >
              {goals.map((goal) => (
                <ProgressReactTui
                  key={goal.label}
                  look={look}
                  label={goal.label}
                  value={goal.value}
                />
              ))}
              <MeterReactTui
                look={look}
                label="Seats used"
                value={42}
                max={50}
                valueText="42 of 50"
              />
            </SectionReactTui>
          </StackItemReactTui>
          <StackItemReactTui look={look} even>
            <SectionReactTui
              look={look}
              surface="card"
              pad="3"
              gap="2"
              title="Activity"
            >
              <TabsReactTui
                look={look}
                value={tab}
                tabs={[
                  { value: "all", label: "All", content: getTabSummary(tab) },
                  {
                    value: "mentions",
                    label: "Mentions",
                    content: getTabSummary(tab)
                  }
                ]}
              />
              {getEvents(tab).map((event) => (
                <EventRow key={event.who} look={look} event={event} />
              ))}
            </SectionReactTui>
          </StackItemReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} align="stretch" justify="between">
          <TextReactTui look={look} tone="muted">
            {"←→ range  tab activity  e export  ctrl+c quit"}
          </TextReactTui>
          <TextReactTui look={look} tone="muted">
            updated 09:41
          </TextReactTui>
        </HStackReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
