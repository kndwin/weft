import { UiSchema } from "@effect/ui"
import { Schema } from "effect"
import { RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { ModeSchema } from "../../platform/theme/theme.schema.ts"

export const TourPropsSchema = Schema.Struct({ renderer: RendererSchema })
export type TourProps = typeof TourPropsSchema.Type

export const TourModelSchema = Schema.Struct({
  recipe: Schema.String,
  theme: Schema.String,
  mode: ModeSchema
})
export type TourModel = typeof TourModelSchema.Type

export const TourMessageSchema = UiSchema.TaggedEnum({
  PickedRecipe: { recipe: Schema.String },
  PickedTheme: { theme: Schema.String },
  PickedMode: { mode: ModeSchema }
})
