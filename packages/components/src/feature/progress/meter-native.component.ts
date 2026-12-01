import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { ProgressNative } from "./progress-native.component.ts"

export const MeterNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: number
    readonly max?: number | undefined
    readonly valueText?: string | undefined
  }
) => ProgressNative(h, look, options)
