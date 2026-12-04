import { UiSchema } from "effect/ui"
import { Schema } from "effect"
import { InteractionSchema, LayoutSchema, PlatformSchema, SpecimenSchema } from "../platforms/platforms.schema.ts"
import { VarsSchema } from "../theme/theme.schema.ts"

export const PreviewStateSchema = Schema.Struct({
  specimens: Schema.Array(SpecimenSchema),
  focus: Schema.NullOr(Schema.Number),
  hidden: Schema.Array(Schema.Number),
  presses: Schema.Record(Schema.String, Schema.Number),
  note: Schema.NullOr(Schema.String)
})
export type PreviewState = typeof PreviewStateSchema.Type

export const PreviewItemSchema = Schema.Struct({
  value: Schema.String,
  label: Schema.String,
  disabled: Schema.Boolean
})
export type PreviewItem = typeof PreviewItemSchema.Type

export const LivePreviewPropsSchema = Schema.Struct({
  page: Schema.String,
  platform: PlatformSchema,
  vars: VarsSchema,
  theme: Schema.optionalKey(Schema.String),
  layout: LayoutSchema,
  specimens: Schema.Array(SpecimenSchema)
})
export type LivePreviewProps = typeof LivePreviewPropsSchema.Type

export const LivePreviewModelSchema = Schema.Struct({ state: Schema.NullOr(PreviewStateSchema) })
export type LivePreviewModel = typeof LivePreviewModelSchema.Type

export const LivePreviewMessageSchema = UiSchema.TaggedEnum({
  Pressed: { index: Schema.Number, texts: Schema.Array(Schema.String) },
  PressedKey: { key: Schema.String, shift: Schema.Boolean },
  Released: { index: Schema.Number }
})

export const GetInitialPreviewStateInputSchema = Schema.Struct({ specimens: Schema.Array(SpecimenSchema) })
export type GetInitialPreviewStateInput = typeof GetInitialPreviewStateInputSchema.Type

export const GetCurrentPreviewStateInputSchema = Schema.Struct({
  state: Schema.NullOr(PreviewStateSchema),
  specimens: Schema.Array(SpecimenSchema)
})
export type GetCurrentPreviewStateInput = typeof GetCurrentPreviewStateInputSchema.Type

export const GetPressedPreviewStateInputSchema = Schema.Struct({
  state: PreviewStateSchema,
  interaction: InteractionSchema,
  index: Schema.Number,
  texts: Schema.Array(Schema.String)
})
export type GetPressedPreviewStateInput = typeof GetPressedPreviewStateInputSchema.Type

export const GetKeyedPreviewStateInputSchema = Schema.Struct({
  state: PreviewStateSchema,
  interaction: InteractionSchema,
  key: Schema.String,
  shift: Schema.Boolean
})
export type GetKeyedPreviewStateInput = typeof GetKeyedPreviewStateInputSchema.Type

export const GetReleasedPreviewStateInputSchema = Schema.Struct({
  state: PreviewStateSchema,
  index: Schema.Number
})
export type GetReleasedPreviewStateInput = typeof GetReleasedPreviewStateInputSchema.Type

export const GetShownSpecimensInputSchema = Schema.Struct({
  state: PreviewStateSchema,
  interaction: InteractionSchema
})
export type GetShownSpecimensInput = typeof GetShownSpecimensInputSchema.Type
