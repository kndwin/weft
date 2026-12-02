import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { ToggleGroupReact } from "@weft/components/toggle-group-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const AlignmentPicker = () => {
  const [align, setAlign] = useState<ReadonlyArray<string>>(["left"])
  return (
    <VStackReact gap="2">
      <ToggleGroupReact
        label="Text alignment"
        value={[...align]}
        onValueChange={setAlign}
        items={[
          { value: "left", label: "Left" },
          { value: "center", label: "Center" },
          { value: "right", label: "Right" },
          { value: "justify", label: "Justify", disabled: true }
        ]}
      />
      <TextReact size="2" tone="muted">
        Aligned {align[0] ?? "nowhere"}
      </TextReact>
    </VStackReact>
  )
}
