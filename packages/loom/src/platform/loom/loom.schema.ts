import { Schema } from "effect"

export const ArgsSchema = Schema.Record(Schema.String, Schema.Unknown)
export type Args = typeof ArgsSchema.Type

export const ScenarioWithArgsSchema = Schema.Struct({
  args: Schema.Record(Schema.String, Schema.Unknown),
  steps: Schema.Array(Schema.Unknown),
  quiet: Schema.optionalKey(Schema.Boolean)
})
export type ScenarioWithArgs = typeof ScenarioWithArgsSchema.Type

export const RendererSchema = Schema.Literals(["effect-ui", "react"])
export type Renderer = typeof RendererSchema.Type
