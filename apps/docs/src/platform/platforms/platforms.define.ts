import { Html } from "@effect/ui/html"
import { PlatformSchema, PlatformsMessageSchema, PlatformsPropsSchema } from "./platforms.schema.ts"

export const PlatformsDef = Html.component({
  name: "Platforms",
  props: PlatformsPropsSchema,
  model: PlatformSchema,
  message: PlatformsMessageSchema
})
