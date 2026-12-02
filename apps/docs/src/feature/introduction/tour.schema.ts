import { UiSchema } from "@effect/ui"
import { Schema } from "effect"
import { PlatformSchema, RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { ModeSchema } from "../../platform/theme/theme.schema.ts"

export const TourPropsSchema = Schema.Struct({ renderer: RendererSchema, platform: PlatformSchema })
export type TourProps = typeof TourPropsSchema.Type

export const TourModelSchema = Schema.Struct({
  recipe: Schema.String,
  theme: Schema.String,
  mode: ModeSchema,
  platformMenu: Schema.Boolean
})
export type TourModel = typeof TourModelSchema.Type

export const TourMessageSchema = UiSchema.TaggedEnum({
  PickedRecipe: { recipe: Schema.String },
  PickedTheme: { theme: Schema.String },
  PickedMode: { mode: ModeSchema },
  PickedPlatform: { platform: PlatformSchema },
  ChangedPlatformMenu: { open: Schema.Boolean }
})

export const TourEventsSchema = UiSchema.TaggedEnum({
  PickedPlatform: { platform: PlatformSchema }
})
