import type { OpenTui } from "@effect/ui-opentui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { DialogTui } from "./dialog-tui.component.ts"

export const AlertDialogTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly title: string
    readonly description: string
    readonly confirm: string
    readonly cancel?: string | undefined
    readonly tone?: "primary" | "danger" | undefined
  }
) =>
  DialogTui(h, look, {
    size: "1",
    title: options.title,
    description: options.description,
    actions: [
      { label: options.cancel ?? "Cancel", focused: true },
      { label: options.confirm, tone: options.tone ?? "danger" }
    ]
  })
