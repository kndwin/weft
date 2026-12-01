import { UiSchema } from "@effect/ui"
import { Schema } from "effect"
import { ControlKindSchema } from "../../feature/controls/controls.schema.ts"
import { ClipSchema, StepDirectionSchema } from "../../feature/timeline/timeline.schema.ts"
import { RendererSchema } from "../loom/loom.schema.ts"

export const EmbedPropsSchema = Schema.Struct({
  title: Schema.String,
  renderer: RendererSchema,
  scenarios: Schema.Array(Schema.String),
  scenario: Schema.optionalKey(Schema.String)
})
export type EmbedProps = typeof EmbedPropsSchema.Type

export const EmbedModelSchema = Schema.Struct({
  scenario: Schema.String,
  run: Schema.Number,
  clips: Schema.Array(ClipSchema),
  at: Schema.NullOr(Schema.Number),
  args: Schema.String,
  from: Schema.Number,
  edit: Schema.Struct({ count: Schema.Number, patch: Schema.String })
})
export type EmbedModel = typeof EmbedModelSchema.Type

export const EmbedMessageSchema = UiSchema.TaggedEnum({
  PressedScenario: { scenario: Schema.String },
  PressedRun: {},
  PressedStep: { direction: StepDirectionSchema },
  PressedClip: { at: Schema.Number },
  EditedArg: { name: Schema.String, kind: ControlKindSchema, value: Schema.String },
  Recorded: { clips: Schema.Array(ClipSchema), args: Schema.String, from: Schema.Number }
})
