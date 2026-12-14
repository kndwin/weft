import { LookSchema } from "@weft/design-system/resolve-schema"
import { ContainerSchema, RuneStyleSchema } from "../../platform/target/rune.schema.ts"
import { Schema } from "effect"

export const SlotStyleSchema = Schema.Struct({
  style: RuneStyleSchema,
  container: ContainerSchema,
  dropped: Schema.Array(Schema.String)
})
export type SlotStyle = typeof SlotStyleSchema.Type

export const FlatStyleSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown),
  display: Schema.UndefinedOr(Schema.String),
  direction: Schema.UndefinedOr(Schema.String),
  dropped: Schema.Array(Schema.String)
})
export type FlatStyle = typeof FlatStyleSchema.Type

export const GetRuneStylesInputSchema = Schema.Struct({
  ...LookSchema.fields,
  recipe: Schema.Unknown,
  props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  states: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean))
})
export type GetRuneStylesInput = typeof GetRuneStylesInputSchema.Type
