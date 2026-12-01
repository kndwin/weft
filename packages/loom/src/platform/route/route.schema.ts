import { Effect, Schema } from "effect"
import { RendererSchema } from "../loom/loom.schema.ts"

export const ViewSchema = Schema.Literals(["app", "full"])
export type View = typeof ViewSchema.Type

export const FollowSchema = Schema.Literals(["off", "sketches"])
export type Follow = typeof FollowSchema.Type

export const SearchModeSchema = Schema.Literals(["light", "dark"])

export const LoomSearchSchema = Schema.Struct({
  story: Schema.String.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
  scenario: Schema.String.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
  renderer: RendererSchema.pipe(Schema.withDecodingDefaultKey(Effect.succeed("effect-ui" as const))),
  theme: Schema.String.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
  mode: SearchModeSchema.pipe(Schema.withDecodingDefaultKey(Effect.succeed("light" as const))),
  view: ViewSchema.pipe(Schema.withDecodingDefaultKey(Effect.succeed("app" as const))),
  width: Schema.String.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
  follow: FollowSchema.pipe(Schema.withDecodingDefaultKey(Effect.succeed("off" as const)))
})
export type LoomSearch = typeof LoomSearchSchema.Type
