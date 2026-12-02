import { GridReact, GridSpanReact } from "@weft/components/grid-react"
import { SectionReact } from "@weft/components/section-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

const stats = [
  { label: "Visitors", value: "12,480" },
  { label: "Sign-ups", value: "384" },
  { label: "Revenue", value: "$9,210" }
]

export const StatsGrid = () => (
  <GridReact columns="3" gap="3" stack>
    {stats.map((stat) => (
      <SectionReact key={stat.label} as="div" surface="card" pad="4" gap="1">
        <TextReact size="1" tone="muted">
          {stat.label}
        </TextReact>
        <TextReact size="5" weight="semibold">
          {stat.value}
        </TextReact>
      </SectionReact>
    ))}
    <GridSpanReact span="full">
      <SectionReact as="div" surface="muted" pad="4">
        <TextReact size="2">Up 12% on last week</TextReact>
      </SectionReact>
    </GridSpanReact>
  </GridReact>
)
