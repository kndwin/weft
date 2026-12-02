import { ContextMenuReact } from "@weft/components/context-menu-react"
import { TextReact } from "@weft/components/text-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const FileRow = () => {
  const [picked, setPicked] = useState("nothing")
  return (
    <VStackReact gap="2">
      <ContextMenuReact
        onPick={setPicked}
        items={[
          { value: "open", label: "Open" },
          { value: "rename", label: "Rename" },
          "separator",
          { value: "delete", label: "Delete", danger: true }
        ]}
      >
        Right-click report.pdf
      </ContextMenuReact>
      <TextReact size="2" tone="muted">{`Picked: ${picked}`}</TextReact>
    </VStackReact>
  )
}
