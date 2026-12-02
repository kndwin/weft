import { AvatarReact } from "@weft/components/avatar-react"
import { ButtonReact } from "@weft/components/button-react"
import { GridReact } from "@weft/components/grid-react"
import { MeterReact } from "@weft/components/meter-react"
import { ProgressReact } from "@weft/components/progress-react"
import { SectionReact } from "@weft/components/section-react"
import { SelectReact } from "@weft/components/select-react"
import {
  HStackReact,
  StackItemReact,
  StackReact,
  VStackReact
} from "@weft/components/stack-react"
import { TabsReact } from "@weft/components/tabs-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Analytics overview"
export const order = 1

type Range = "7d" | "30d" | "90d"

const stats: Record<
  Range,
  ReadonlyArray<
    readonly [label: string, value: string, delta: string, up: boolean]
  >
> = {
  "7d": [
    ["Revenue", "$12,480", "+4.2%", true],
    ["Active users", "3,214", "+1.8%", true],
    ["Conversion", "2.9%", "-0.3%", false],
    ["Churn", "0.8%", "-0.1%", true]
  ],
  "30d": [
    ["Revenue", "$54,120", "+11.6%", true],
    ["Active users", "9,860", "+6.1%", true],
    ["Conversion", "3.1%", "+0.4%", true],
    ["Churn", "1.2%", "+0.2%", false]
  ],
  "90d": [
    ["Revenue", "$148,900", "+23.0%", true],
    ["Active users", "21,402", "+14.7%", true],
    ["Conversion", "3.0%", "+0.1%", true],
    ["Churn", "1.1%", "-0.4%", true]
  ]
}

const goals: Record<
  Range,
  ReadonlyArray<readonly [label: string, value: number]>
> = {
  "7d": [
    ["Weekly revenue target", 62],
    ["New sign-ups", 81],
    ["Support replies under 1h", 94]
  ],
  "30d": [
    ["Monthly revenue target", 74],
    ["New sign-ups", 58],
    ["Support replies under 1h", 91]
  ],
  "90d": [
    ["Quarterly revenue target", 88],
    ["New sign-ups", 67],
    ["Support replies under 1h", 89]
  ]
}

const ranges = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" }
]

const activity = [
  {
    who: "Grace Hopper",
    what: "upgraded to the Team plan",
    when: "2m ago",
    mention: false
  },
  {
    who: "Alan Turing",
    what: "mentioned you in Q4 planning",
    when: "18m ago",
    mention: true
  },
  {
    who: "Katherine Johnson",
    what: "invited 3 teammates",
    when: "1h ago",
    mention: false
  },
  {
    who: "Margaret Hamilton",
    what: "mentioned you in Release notes",
    when: "3h ago",
    mention: true
  }
]

const isRange = (value: string | null): value is Range =>
  value !== null && value in stats

const Feed = ({ mentionsOnly = false }: { mentionsOnly?: boolean }) => (
  <StackReact
    as="ul"
    direction="column"
    gap="3"
    style={{ margin: 0, padding: 0, listStyle: "none" }}
  >
    {activity
      .filter((item) => !mentionsOnly || item.mention)
      .map((item) => (
        <StackReact
          as="li"
          key={item.who}
          direction="row"
          gap="3"
          align="center"
        >
          <AvatarReact name={item.who} size="1" />
          <StackItemReact as="span" grow>
            <TextReact size="2">
              <TextReact as="strong" weight="medium">
                {item.who}
              </TextReact>{" "}
              {item.what}
            </TextReact>
          </StackItemReact>
          <TextReact size="1" tone="muted">
            {item.when}
          </TextReact>
        </StackReact>
      ))}
  </StackReact>
)

export const DashboardOverview = () => {
  const [range, setRange] = useState<Range>("30d")
  const [feed, setFeed] = useState("all")
  const [exported, setExported] = useState(false)
  return (
    <VStackReact gap="6" style={{ width: "100%" }}>
      <HStackReact justify="between" align="end" gap="3" wrap>
        <VStackReact gap="1">
          <TextReact as="h2" size="5" weight="semibold">
            Overview
          </TextReact>
          <TextReact as="p" size="2" tone="muted">
            How the business is doing, at a glance.
          </TextReact>
        </VStackReact>
        <HStackReact gap="2" align="end">
          <SelectReact
            label="Range"
            value={range}
            items={ranges}
            onValueChange={(value) => {
              if (isRange(value)) {
                setRange(value)
                setExported(false)
              }
            }}
          />
          <ButtonReact onClick={() => setExported(true)}>
            {(exported && "Exported") || "Export"}
          </ButtonReact>
        </HStackReact>
      </HStackReact>
      <GridReact columns="4" gap="3" stack>
        {stats[range].map(([label, value, delta, up]) => (
          <SectionReact key={label} as="div" surface="card" pad="4" gap="1">
            <TextReact size="2" tone="muted">
              {label}
            </TextReact>
            <TextReact size="6" weight="semibold">
              {value}
            </TextReact>
            <TextReact size="1" tone={(up && "accent") || "danger"}>
              {delta} vs previous period
            </TextReact>
          </SectionReact>
        ))}
      </GridReact>
      <GridReact columns="2" gap="3" stack>
        <SectionReact as="div" surface="card" pad="4" gap="4">
          <TextReact as="h3" weight="semibold">
            Goals
          </TextReact>
          {goals[range].map(([label, value]) => (
            <ProgressReact
              key={label}
              label={label}
              value={value}
              valueText={`${value}%`}
            />
          ))}
          <MeterReact
            label="Seats used"
            value={42}
            max={50}
            valueText="42 of 50"
          />
        </SectionReact>
        <SectionReact as="div" surface="card" pad="4" gap="3">
          <TextReact as="h3" weight="semibold">
            Activity
          </TextReact>
          <TabsReact
            label="Activity feed"
            value={feed}
            onValueChange={(value) => setFeed(String(value))}
            tabs={[
              { value: "all", label: "All", content: <Feed /> },
              {
                value: "mentions",
                label: "Mentions",
                content: <Feed mentionsOnly />
              }
            ]}
          />
        </SectionReact>
      </GridReact>
    </VStackReact>
  )
}
