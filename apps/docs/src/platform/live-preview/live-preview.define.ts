import { Html } from "@effect/ui/html"
import { LivePreviewMessageSchema, LivePreviewModelSchema, LivePreviewPropsSchema } from "./live-preview.schema.ts"

export const LivePreviewDef = Html.component({
  name: "LivePreview",
  props: LivePreviewPropsSchema,
  model: LivePreviewModelSchema,
  message: LivePreviewMessageSchema
})
