import { Schema } from "effect"

export const SystemSlugSchema = Schema.Literals([
  "tokens",
  "values",
  "recipes",
  "composition",
  "parts",
  "themes",
  "targets",
  "reference",
  "web",
  "engine",
  "css",
  "runtime",
  "adapters",
  "tui",
  "terminal"
])
export type SystemSlug = typeof SystemSlugSchema.Type

export const SystemPageIdSchema = Schema.Union([Schema.Literal("overview"), SystemSlugSchema])
export type SystemPageId = typeof SystemPageIdSchema.Type

export const SystemSectionSchema = Schema.Literals(["Design system", "HTML & CSS engine", "Terminal engine"])
export type SystemSection = typeof SystemSectionSchema.Type

export const AreaSchema = Schema.Literals(["Components", "Templates", "System"])
export type Area = typeof AreaSchema.Type
