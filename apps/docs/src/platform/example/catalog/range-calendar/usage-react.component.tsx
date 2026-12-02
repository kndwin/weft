import { RangeCalendarReact } from "@weft/components/range-calendar-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const StayPicker = () => {
  const [stay, setStay] = useState({ start: "2026-06-12", end: "2026-06-15" })
  return (
    <VStackReact gap="3">
      <RangeCalendarReact
        locale="en-US"
        min="2026-06-01"
        value={stay}
        onValueChange={setStay}
      />
      <TextReact size="2" tone="muted">
        {stay.start} → {stay.end}
      </TextReact>
    </VStackReact>
  )
}
