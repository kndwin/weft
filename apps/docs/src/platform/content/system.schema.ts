import { Schema } from "effect"

export const SystemSlugSchema = Schema.Literals([
  "tokens",
  "parts",
  "styles",
  "themes",
  "reference",
  "engine",
  "css",
  "runtime",
  "adapters",
  "targets"
])
export type SystemSlug = typeof SystemSlugSchema.Type

export const SystemPageIdSchema = Schema.Union([Schema.Literal("overview"), SystemSlugSchema])
export type SystemPageId = typeof SystemPageIdSchema.Type

export const AreaSchema = Schema.Literals(["Components", "System"])
export type Area = typeof AreaSchema.Type
