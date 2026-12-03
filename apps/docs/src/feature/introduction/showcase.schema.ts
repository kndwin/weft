import { UiSchema } from "effect/ui"
import { Schema } from "effect"
import { PlatformSchema } from "../../platform/platforms/platforms.schema.ts"
import { VarsSchema } from "../../platform/theme/theme.schema.ts"

export const ShowcasePropsSchema = Schema.Struct({ platform: PlatformSchema, vars: VarsSchema })
export type ShowcaseProps = typeof ShowcasePropsSchema.Type

export const ShowcaseModelSchema = Schema.Struct({ template: Schema.String })
export type ShowcaseModel = typeof ShowcaseModelSchema.Type

export const ShowcaseMessageSchema = UiSchema.TaggedEnum({
  PickedTemplate: { template: Schema.String },
  PickedPlatform: { platform: PlatformSchema }
})

export const ShowcaseEventsSchema = UiSchema.TaggedEnum({
  PickedPlatform: { platform: PlatformSchema }
})
