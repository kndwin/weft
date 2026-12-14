import { Schema } from "effect"

export const SystemSlugSchema = Schema.Literals(["tokens", "recipes", "themes", "reference"])
export type SystemSlug = typeof SystemSlugSchema.Type

export const LegacySystemSlugSchema = Schema.Literals(["values", "composition", "parts", "targets", "loom"])
export type LegacySystemSlug = typeof LegacySystemSlugSchema.Type

export const SystemRouteSlugSchema = Schema.Union([SystemSlugSchema, LegacySystemSlugSchema])
export type SystemRouteSlug = typeof SystemRouteSlugSchema.Type

export const PlatformSlugSchema = Schema.Literals(["web", "web-build", "web-adapters", "terminal", "native", "desktop"])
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

export const LoomSlugSchema = Schema.Literals(["writing", "react", "timeline", "sketches", "setup"])
export type LoomSlug = typeof LoomSlugSchema.Type

export const SystemPageIdSchema = Schema.Union([
  Schema.Literals([
    "overview",
    "platforms",
    "loom",
    "loom-writing",
    "loom-react",
    "loom-timeline",
    "loom-sketches",
    "loom-setup"
  ]),
  SystemSlugSchema,
  PlatformSlugSchema
])
export type SystemPageId = typeof SystemPageIdSchema.Type

export const AreaSchema = Schema.Literals(["Guide", "Components", "Templates", "Loom", "Platforms", "System"])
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
