import { MenuReact } from "@weft/components/menu-react"
import { TextReact } from "@weft/components/text-react"
import { HStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const FileActions = () => {
  const [picked, setPicked] = useState("nothing")
  return (
    <HStackReact gap="3" align="center">
      <MenuReact
        trigger="Actions"
        onPick={setPicked}
        items={[
          { value: "rename", label: "Rename" },
          { value: "duplicate", label: "Duplicate" },
          { value: "archive", label: "Archive", disabled: true },
          "separator",
          { value: "delete", label: "Delete", danger: true }
        ]}
      />
      <TextReact size="2" tone="muted">{`Picked: ${picked}`}</TextReact>
    </HStackReact>
  )
}
