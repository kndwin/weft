import { HStackReact } from "@weft/components/stack-react"
import { TooltipReact } from "@weft/components/tooltip-react"

export const title = "Usage"
export const order = 1

export const EditorToolbar = () => (
  <HStackReact gap="1">
    <TooltipReact label="Undo" trigger="↶" content="Undo" />
    <TooltipReact label="Redo" trigger="↷" content="Redo" />
    <TooltipReact label="Bold" trigger="B" content="Bold" side="bottom" />
  </HStackReact>
)
