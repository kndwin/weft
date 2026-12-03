import { ShowcaseDef } from "./showcase.define.ts"
import { ShowcaseEventsSchema } from "./showcase.schema.ts"

export const update = ShowcaseDef.update({
  PickedTemplate: ($, { template }) => ({ ...$.model, template }),
  PickedPlatform: ($, { platform }) => $.emit(ShowcaseEventsSchema.PickedPlatform({ platform }))
})
