import { CenterReact } from "@weft/components/center-react"
import { SectionReact } from "@weft/components/section-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

export const EmptyState = () => (
  <SectionReact as="div" surface="muted" pad="6" style={{ height: "14rem" }}>
    <CenterReact fill>
      <SectionReact as="div" surface="card" pad="4" gap="1">
        <TextReact size="3" weight="semibold">
          No projects yet
        </TextReact>
        <TextReact size="2" tone="muted">
          Create one to get started.
        </TextReact>
      </SectionReact>
    </CenterReact>
  </SectionReact>
)
