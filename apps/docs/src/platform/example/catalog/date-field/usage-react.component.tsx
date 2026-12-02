import { DateFieldReact } from "@weft/components/date-field-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const EventForm = () => {
  const [date, setDate] = useState<string | null>("2026-06-12")
  const [invalid, setInvalid] = useState(false)
  return (
    <VStackReact gap="2" style={{ width: "16rem" }}>
      <DateFieldReact
        label="Event date"
        name="eventDate"
        locale="en-US"
        required
        value={date}
        onValueChange={(next) => {
          setDate(next)
          setInvalid(false)
        }}
        onInvalid={() => setInvalid(true)}
      />
      <TextReact size="2" tone="muted">
        {(invalid && "That isn't a date.") || `Saved: ${date ?? "none"}`}
      </TextReact>
    </VStackReact>
  )
}
