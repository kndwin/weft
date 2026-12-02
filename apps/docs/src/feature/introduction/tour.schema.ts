import { UiSchema } from "effect/ui"
import { Schema } from "effect"
import { PlatformSchema, RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { ModeSchema } from "../../platform/theme/theme.schema.ts"

export const TourPropsSchema = Schema.Struct({ renderer: RendererSchema, platform: PlatformSchema })
export type TourProps = typeof TourPropsSchema.Type

export const TourModelSchema = Schema.Struct({
  file: Schema.String,
  collapsed: Schema.Array(Schema.String),
  theme: Schema.String,
  mode: ModeSchema,
  platformMenu: Schema.Boolean,
  settled: PlatformSchema
})
export type TourModel = typeof TourModelSchema.Type

export const TourMessageSchema = UiSchema.TaggedEnum({
  PickedFile: { file: Schema.String },
  ToggledFolder: { path: Schema.String, open: Schema.Boolean },
  PickedTheme: { theme: Schema.String },
  PickedMode: { mode: ModeSchema },
  PickedPlatform: { platform: PlatformSchema },
  ChangedPlatformMenu: { open: Schema.Boolean },
  Settled: { platform: PlatformSchema }
})

export const TourEventsSchema = UiSchema.TaggedEnum({
  PickedPlatform: { platform: PlatformSchema }
})
