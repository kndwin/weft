import { Schema } from "effect"

export const ReactUpdateSchema = Schema.Struct({
  seq: Schema.Number,
  at: Schema.Number,
  patch: Schema.Record(Schema.String, Schema.Unknown),
  args: Schema.Record(Schema.String, Schema.Unknown)
})
export type ReactUpdate = typeof ReactUpdateSchema.Type

export const ComposeReactRecordingInputSchema = Schema.Struct({
  updates: Schema.Array(ReactUpdateSchema),
  args: Schema.Record(Schema.String, Schema.Unknown),
  from: Schema.Number
})
export type ComposeReactRecordingInput = typeof ComposeReactRecordingInputSchema.Type

export const GetArgsAtInputSchema = Schema.Struct({
  initial: Schema.Record(Schema.String, Schema.Unknown),
  updates: Schema.Array(ReactUpdateSchema),
  seq: Schema.Number
})
export type GetArgsAtInput = typeof GetArgsAtInputSchema.Type
