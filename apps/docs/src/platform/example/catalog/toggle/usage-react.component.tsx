import { HStackReact } from "@weft/components/stack-react"
import { ToggleReact } from "@weft/components/toggle-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const FormattingBar = () => {
  const [bold, setBold] = useState(true)
  const [italic, setItalic] = useState(false)
  return (
    <HStackReact gap="1">
      <ToggleReact label="Bold" pressed={bold} onPressedChange={setBold}>
        B
      </ToggleReact>
      <ToggleReact label="Italic" pressed={italic} onPressedChange={setItalic}>
        I
      </ToggleReact>
      <ToggleReact label="Strikethrough" size="1" disabled>
        S
      </ToggleReact>
    </HStackReact>
  )
}
