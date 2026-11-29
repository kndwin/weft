import { Schema } from "effect"

export const MapNativeStyleToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown)
})
export type MapNativeStyleToCssInput = typeof MapNativeStyleToCssInputSchema.Type
