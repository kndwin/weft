import { ButtonReact } from "@weft/components/button-react"
import { SectionReact } from "@weft/components/section-react"
import { HStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

export const BillingCard = () => (
  <SectionReact surface="card">
    <SectionReact as="div" pad="4" gap="1" divided>
      <TextReact size="3" weight="semibold">
        Billing
      </TextReact>
      <TextReact size="2" tone="muted">
        You are on the Pro plan.
      </TextReact>
    </SectionReact>
    <SectionReact as="div" pad="4">
      <HStackReact justify="end" gap="2">
        <ButtonReact tone="neutral">Cancel plan</ButtonReact>
        <ButtonReact tone="primary">Upgrade</ButtonReact>
      </HStackReact>
    </SectionReact>
  </SectionReact>
)
