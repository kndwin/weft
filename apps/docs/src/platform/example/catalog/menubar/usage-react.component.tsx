import { MenubarReact } from "@weft/components/menubar-react"
import { TextReact } from "@weft/components/text-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const EditorMenubar = () => {
  const [picked, setPicked] = useState("nothing")
  return (
    <VStackReact gap="2">
      <MenubarReact
        label="Editor"
        onPick={(menu, value) => setPicked(`${menu} → ${value}`)}
        menus={[
          {
            name: "File",
            items: [
              { value: "new", label: "New" },
              { value: "open", label: "Open…" },
              "separator",
              { value: "save", label: "Save" }
            ]
          },
          {
            name: "Edit",
            items: [
              { value: "undo", label: "Undo" },
              { value: "redo", label: "Redo" }
            ]
          },
          {
            name: "View",
            items: [
              { value: "zoom-in", label: "Zoom in" },
              { value: "zoom-out", label: "Zoom out" }
            ]
          }
        ]}
      />
      <TextReact size="2" tone="muted">{`Picked: ${picked}`}</TextReact>
    </VStackReact>
  )
}
