import { Schema } from "effect"

export const SystemSlugSchema = Schema.Literals([
  "tokens",
  "values",
  "recipes",
  "composition",
  "parts",
  "themes",
  "targets",
  "reference"
])
export type SystemSlug = typeof SystemSlugSchema.Type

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
  Schema.Literals(["overview", "engines"]),
  SystemSlugSchema,
  EngineSlugSchema
])
export type SystemPageId = typeof SystemPageIdSchema.Type

export const SystemSectionSchema = Schema.Literals(["Design system"])
export type SystemSection = typeof SystemSectionSchema.Type

export const EngineSectionSchema = Schema.Literals(["Engines", "HTML & CSS engine", "Terminal engine", "Native engine"])
export type EngineSection = typeof EngineSectionSchema.Type

export const AreaSchema = Schema.Literals(["Components", "Templates", "System", "Engines"])
export type Area = typeof AreaSchema.Type
