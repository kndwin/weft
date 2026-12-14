import { LookSchema } from "@weft/design-system/resolve-schema"
import { ContainerSchema, GpuiStyleSchema } from "../../platform/target/gpui.schema.ts"
import { Schema } from "effect"

export const SlotStyleSchema = Schema.Struct({
  style: GpuiStyleSchema,
  container: ContainerSchema,
  dropped: Schema.Array(Schema.String)
})
export type SlotStyle = typeof SlotStyleSchema.Type

export const FlatStyleSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown),
  display: Schema.UndefinedOr(Schema.String),
  direction: Schema.UndefinedOr(Schema.String),
  position: Schema.UndefinedOr(Schema.String),
  lineHeightScale: Schema.UndefinedOr(Schema.Number),
  dropped: Schema.Array(Schema.String)
})
export type FlatStyle = typeof FlatStyleSchema.Type

export const GetGpuiStylesInputSchema = Schema.Struct({
  ...LookSchema.fields,
  recipe: Schema.Unknown,
  props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  states: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean))
})
export type GetGpuiStylesInput = typeof GetGpuiStylesInputSchema.Type
