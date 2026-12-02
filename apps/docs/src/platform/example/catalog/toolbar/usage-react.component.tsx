import { ToolbarReact } from "@weft/components/toolbar-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const EditorToolbar = () => {
  const [bold, setBold] = useState(true)
  const [italic, setItalic] = useState(false)
  return (
    <ToolbarReact
      label="Formatting"
      items={[
        {
          value: "bold",
          label: "Bold",
          glyph: "B",
          pressed: bold,
          onClick: () => setBold(!bold)
        },
        {
          value: "italic",
          label: "Italic",
          glyph: "I",
          pressed: italic,
          onClick: () => setItalic(!italic)
        },
        "separator",
        { value: "link", label: "Insert link", onClick: () => undefined },
        {
          value: "image",
          label: "Insert image",
          disabled: true,
          onClick: () => undefined
        }
      ]}
    />
  )
}
