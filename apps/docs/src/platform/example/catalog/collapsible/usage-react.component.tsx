import { CollapsibleReact } from "@weft/components/collapsible-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const ShippingDetails = () => {
  const [open, setOpen] = useState(false)
  return (
    <CollapsibleReact
      trigger="Shipping details"
      open={open}
      onOpenChange={setOpen}
    >
      <TextReact as="p" size="2">
        Standard shipping takes 3 to 5 working days. Express arrives the next
        day.
      </TextReact>
    </CollapsibleReact>
  )
}
