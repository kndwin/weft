import { RadioGroupReact } from "@weft/components/radio-group-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
  { value: "enterprise", label: "Enterprise", disabled: true }
]

const cycles = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" }
]

export const PlanPicker = () => {
  const [plan, setPlan] = useState<string | null>("pro")
  const [cycle, setCycle] = useState<string | null>("monthly")
  return (
    <VStackReact gap="4">
      <RadioGroupReact
        label="Plan"
        items={plans}
        value={plan}
        onValueChange={setPlan}
      />
      <RadioGroupReact
        label="Billing cycle"
        orientation="horizontal"
        items={cycles}
        value={cycle}
        onValueChange={setCycle}
      />
    </VStackReact>
  )
}
