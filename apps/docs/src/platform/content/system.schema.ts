import { Schema } from "effect"

export const SystemSlugSchema = Schema.Literals(["tokens", "recipes", "themes", "reference", "loom"])
export type SystemSlug = typeof SystemSlugSchema.Type

export const LegacySystemSlugSchema = Schema.Literals(["values", "composition", "parts", "targets"])
export type LegacySystemSlug = typeof LegacySystemSlugSchema.Type

export const SystemRouteSlugSchema = Schema.Union([SystemSlugSchema, LegacySystemSlugSchema])
export type SystemRouteSlug = typeof SystemRouteSlugSchema.Type

export const PlatformSlugSchema = Schema.Literals(["web", "web-build", "web-adapters", "terminal", "native"])
export type PlatformSlug = typeof PlatformSlugSchema.Type

export const EngineSlugSchema = Schema.Literals([
  "html-css",
  "html-css-build",
  "html-css-output",
  "html-css-runtime",
  "html-css-adapters",
  "tui",
  "tui-output",
  "native",
  "native-output"
])
export type EngineSlug = typeof EngineSlugSchema.Type

export const SystemPageIdSchema = Schema.Union([
  Schema.Literals(["overview", "platforms"]),
  SystemSlugSchema,
  PlatformSlugSchema
])
export type SystemPageId = typeof SystemPageIdSchema.Type

export const AreaSchema = Schema.Literals(["Guide", "Components", "Templates", "Platforms", "System"])
export type Area = typeof AreaSchema.Type

export const ComponentGroupSchema = Schema.Literals([
  "Actions",
  "Forms",
  "Dates",
  "Overlays",
  "Navigation",
  "Data",
  "Layout"
])
export type ComponentGroup = typeof ComponentGroupSchema.Type
