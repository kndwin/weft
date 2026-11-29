import { Command } from "@effect/ui"
import { Effect, Schema } from "effect"
import { LivePreviewMessageSchema } from "./live-preview.schema.ts"

export const ReleasePress = Command.make("weft/docs/ReleasePress", { args: { index: Schema.Number } }, ({ index }) =>
  Effect.sleep("180 millis").pipe(Effect.as(LivePreviewMessageSchema.Released({ index })))
)
