import * as EngineTarget from "@weft/design-system/EngineTarget"
import type { Length } from "@weft/design-system/StyleSchema"
import type { Ref } from "@weft/design-system/Token"
import { Predicate, Schema } from "effect"
import type { NativeOnly } from "./native.schema.ts"

const radiusKeys = [
  "borderRadius",
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomLeftRadius",
  "borderBottomRightRadius"
] as const

export type Extensions = { readonly [K in (typeof radiusKeys)[number]]?: Ref<"Length"> | Length } & {
  readonly boxShadow?: Ref<"Shadow">
} & NativeOnly

export const Target = EngineTarget.make("native", {
  extensions: Schema.declare((u: unknown): u is Extensions => Predicate.isObject(u)),
  states: [
    "disabled",
    "busy",
    "pressed",
    "current",
    "checked",
    "indeterminate",
    "selected",
    "highlighted",
    "open",
    "success",
    "error",
    "active",
    "focusVisible"
  ]
})

export const BorderCurve = { Circular: "circular", Continuous: "continuous" } as const

export const remPixels = 16

export const defaultFontSize = 14
