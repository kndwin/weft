import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { DialogNative } from "./dialog-native.component.ts"

export const AlertDialogNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly title: string
    readonly description: string
    readonly confirm: string
    readonly cancel?: string | undefined
    readonly tone?: "primary" | "danger" | undefined
    readonly onConfirm?: Msg | undefined
    readonly onCancel?: Msg | undefined
  }
) =>
  DialogNative(h, look, {
    size: "1",
    title: options.title,
    description: options.description,
    actions: [
      { label: options.cancel ?? "Cancel", onPress: options.onCancel },
      { label: options.confirm, tone: options.tone ?? "danger", onPress: options.onConfirm }
    ]
  })
