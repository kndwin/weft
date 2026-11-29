import { UiSchema } from "@effect/ui"
import { Schema } from "effect"

export const MapNativeStyleToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown)
})
export type MapNativeStyleToCssInput = typeof MapNativeStyleToCssInputSchema.Type

export const PlatformSchema = Schema.Literals(["web", "terminal", "ios", "android"])
export type Platform = typeof PlatformSchema.Type

export const PlatformsPropsSchema = Schema.Struct({ vars: Schema.Record(Schema.String, Schema.String) })

export const PlatformsMessageSchema = UiSchema.TaggedEnum({ Picked: { value: Schema.String } })
