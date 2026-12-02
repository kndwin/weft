import { DatePickerReact } from "@weft/components/date-picker-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const DepartureForm = () => {
  const [departure, setDeparture] = useState<string | null>(null)
  return (
    <VStackReact gap="2" style={{ width: "16rem" }}>
      <DatePickerReact
        label="Departure"
        name="departure"
        locale="en-US"
        min="2026-01-01"
        max="2026-12-31"
        value={departure}
        onValueChange={setDeparture}
      />
      <TextReact size="2" tone="muted">
        {(departure && `Leaving ${departure}`) || "No date picked yet."}
      </TextReact>
    </VStackReact>
  )
}
