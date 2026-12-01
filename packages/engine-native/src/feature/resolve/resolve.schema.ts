import { LookSchema } from "@weft/design-system/resolve-schema"
import { Schema } from "effect"

export const DimensionSchema = Schema.Union([
  Schema.Number,
  Schema.Literal("auto"),
  Schema.TemplateLiteral([Schema.Number, "%"])
])
export type Dimension = typeof DimensionSchema.Type

export const ViewStyleSchema = Schema.Record(Schema.String, Schema.Unknown)
export type ViewStyle = typeof ViewStyleSchema.Type

export const TextStyleSchema = Schema.Record(Schema.String, Schema.Unknown)
export type TextStyle = typeof TextStyleSchema.Type

export const SlotStyleSchema = Schema.Struct({
  view: ViewStyleSchema,
  text: TextStyleSchema,
  dropped: Schema.Array(Schema.String)
})
export type SlotStyle = typeof SlotStyleSchema.Type

export const FlatStyleSchema = Schema.Struct({
  view: ViewStyleSchema,
  text: TextStyleSchema,
  lineHeightScale: Schema.UndefinedOr(Schema.Number),
  dropped: Schema.Array(Schema.String)
})
export type FlatStyle = typeof FlatStyleSchema.Type

export const ShadowSchema = Schema.Struct({
  shadowColor: Schema.String,
  shadowOffset: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
  shadowOpacity: Schema.Number,
  shadowRadius: Schema.Number,
  elevation: Schema.Number
})
export type Shadow = typeof ShadowSchema.Type

export const GetNativeStylesInputSchema = Schema.Struct({
  ...LookSchema.fields,
  recipe: Schema.Unknown,
  props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  states: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean))
})
export type GetNativeStylesInput = typeof GetNativeStylesInputSchema.Type
