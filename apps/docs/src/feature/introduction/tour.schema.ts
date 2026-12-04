import { UiSchema } from "effect/ui"
import { Schema } from "effect"
import { PlatformSchema, RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { VarsSchema } from "../../platform/theme/theme.schema.ts"

export const TourPropsSchema = Schema.Struct({
  renderer: RendererSchema,
  platform: PlatformSchema,
  vars: VarsSchema,
  theme: Schema.String
})
export type TourProps = typeof TourPropsSchema.Type

export const TourHandleSchema = Schema.Literals(["files", "code"])
export type TourHandle = typeof TourHandleSchema.Type

export const TourModelSchema = Schema.Struct({
  file: Schema.String,
  collapsed: Schema.Array(Schema.String),
  files: Schema.Number,
  code: Schema.Number,
  template: Schema.String,
  resizing: Schema.optional(TourHandleSchema)
})
export type TourModel = typeof TourModelSchema.Type

export const TourMessageSchema = UiSchema.TaggedEnum({
  PickedFile: { file: Schema.String },
  ToggledFolder: { path: Schema.String, open: Schema.Boolean },
  PickedPlatform: { platform: PlatformSchema },
  PickedTemplate: { template: Schema.String },
  StartedResize: { handle: TourHandleSchema },
  Resized: { at: Schema.Number },
  EndedResize: {}
})

export const TourEventsSchema = UiSchema.TaggedEnum({
  PickedPlatform: { platform: PlatformSchema }
})
