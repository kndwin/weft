import { PopoverReact } from "@weft/components/popover-react"
import { SwitchReact } from "@weft/components/switch-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const ViewOptions = () => {
  const [compact, setCompact] = useState(false)
  return (
    <PopoverReact
      trigger="View options"
      tone="neutral"
      side="bottom"
      title="View"
      description="Choose how dense the list is."
    >
      <SwitchReact
        label="Compact rows"
        checked={compact}
        onCheckedChange={setCompact}
      />
    </PopoverReact>
  )
}
