import { Predicate, Schema } from "effect"
import type { Decl } from "../../feature/style/rule.constant.ts"
import * as EngineTarget from "../target/engine-target.make.ts"

export const Target = EngineTarget.make("web", {
  extensions: Schema.declare((u: unknown): u is Decl => Predicate.isObject(u))
})
