import type { Look } from "@weft/engine-tui/styles-schema"
import { ProgressReactTui } from "./progress-react-tui.component.tsx"

export const MeterReactTui = (props: {
  readonly look: Look
  readonly label: string
  readonly value: number
  readonly max?: number | undefined
  readonly valueText?: string | undefined
}) => <ProgressReactTui {...props} />
