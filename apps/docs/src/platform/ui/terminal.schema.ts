import { Schema } from "effect"

export const MapTerminalTextToRunsInputSchema = Schema.Struct({
  text: Schema.String,
  fg: Schema.String,
  bg: Schema.String
})
export type MapTerminalTextToRunsInput = typeof MapTerminalTextToRunsInputSchema.Type

export const TerminalRunSchema = Schema.Struct({ text: Schema.String, block: Schema.optional(Schema.String) })
export type TerminalRun = typeof TerminalRunSchema.Type
