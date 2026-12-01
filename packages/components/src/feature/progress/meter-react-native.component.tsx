import type { Look } from "@weft/design-system/resolve-schema"
import { ProgressReactNative } from "./progress-react-native.component.tsx"

export const MeterReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: number
  readonly max?: number | undefined
  readonly valueText?: string | undefined
}) => <ProgressReactNative {...props} />
