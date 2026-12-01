import type { Look } from "@weft/design-system/resolve-schema"
import { DialogReactNative } from "./dialog-react-native.component.tsx"

export const AlertDialogReactNative = (props: {
  readonly look: Look
  readonly title: string
  readonly description: string
  readonly confirm: string
  readonly cancel?: string | undefined
  readonly tone?: "primary" | "danger" | undefined
  readonly onConfirm?: (() => void) | undefined
  readonly onCancel?: (() => void) | undefined
}) => (
  <DialogReactNative
    look={props.look}
    size="1"
    title={props.title}
    description={props.description}
    actions={[
      { label: props.cancel ?? "Cancel", onPress: props.onCancel },
      { label: props.confirm, tone: props.tone ?? "danger", onPress: props.onConfirm }
    ]}
  />
)
