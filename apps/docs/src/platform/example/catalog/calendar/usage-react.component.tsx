import { CalendarReact } from "@weft/components/calendar-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const BookingCalendar = () => {
  const [day, setDay] = useState<string | null>("2026-06-12")
  return (
    <VStackReact gap="3">
      <CalendarReact
        locale="en-US"
        min="2026-06-01"
        max="2026-08-31"
        value={day}
        onValueChange={setDay}
      />
      <TextReact size="2" tone="muted">
        {(day && `Booked for ${day}`) || "Pick a day."}
      </TextReact>
    </VStackReact>
  )
}
