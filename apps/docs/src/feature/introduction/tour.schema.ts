import { UiSchema } from "@effect/ui"
import { Schema } from "effect"
import { RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { ModeSchema } from "../../platform/theme/theme.schema.ts"

export const TourPropsSchema = Schema.Struct({ renderer: RendererSchema })
export type TourProps = typeof TourPropsSchema.Type

export const TourModelSchema = Schema.Struct({
  step: Schema.Number,
  theme: Schema.String,
  mode: ModeSchema,
  presses: Schema.Number
})
export type TourModel = typeof TourModelSchema.Type

export const TourMessageSchema = UiSchema.TaggedEnum({
  PickedStep: { step: Schema.Number },
  PickedTheme: { theme: Schema.String },
  PickedMode: { mode: ModeSchema },
  Pressed: {},
  Restarted: {}
})

export const TourStepSchema = Schema.Struct({ title: Schema.String, text: Schema.String })
export type TourStep = typeof TourStepSchema.Type
