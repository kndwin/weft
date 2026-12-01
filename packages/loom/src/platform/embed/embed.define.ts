import { Html } from "@effect/ui/html"
import { EmbedMessageSchema, EmbedModelSchema, EmbedPropsSchema } from "./embed.schema.ts"

export const EmbedDef = Html.component({
  name: "LoomEmbed",
  props: EmbedPropsSchema,
  model: EmbedModelSchema,
  message: EmbedMessageSchema
})
