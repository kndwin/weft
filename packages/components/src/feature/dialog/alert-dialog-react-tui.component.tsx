import type { Look } from "@weft/engine-tui/styles-schema"
import { DialogReactTui } from "./dialog-react-tui.component.tsx"

export const AlertDialogReactTui = (options: {
  readonly look: Look
  readonly title: string
  readonly description: string
  readonly confirm: string
  readonly cancel?: string | undefined
  readonly tone?: "primary" | "danger" | undefined
}) => (
  <DialogReactTui
    look={options.look}
    size="1"
    title={options.title}
    description={options.description}
    actions={[
      { label: options.cancel ?? "Cancel", focused: true },
      { label: options.confirm, tone: options.tone ?? "danger" }
    ]}
  />
)
