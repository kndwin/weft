import { Schema } from "effect"

export const BorderCurveSchema = Schema.Literals(["circular", "continuous"])
export type BorderCurve = typeof BorderCurveSchema.Type

export const NativeOnlySchema = Schema.Struct({
  borderCurve: Schema.optionalKey(BorderCurveSchema),
  elevation: Schema.optionalKey(Schema.Number),
  includeFontPadding: Schema.optionalKey(Schema.Boolean)
})
export type NativeOnly = typeof NativeOnlySchema.Type
