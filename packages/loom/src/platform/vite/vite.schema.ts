import { Schema } from "effect"

export const MapGlobToRegExpInputSchema = Schema.Struct({ glob: Schema.String })
export type MapGlobToRegExpInput = typeof MapGlobToRegExpInputSchema.Type

export const GetGlobBaseInputSchema = Schema.Struct({ glob: Schema.String })
export type GetGlobBaseInput = typeof GetGlobBaseInputSchema.Type

export const LoomFileSchema = Schema.Struct({
  path: Schema.String,
  name: Schema.String,
  sketch: Schema.Boolean,
  modified: Schema.Number,
  exports: Schema.Array(Schema.String)
})
export type LoomFile = typeof LoomFileSchema.Type

export const GetEntrySourceInputSchema = Schema.Struct({
  config: Schema.NullOr(Schema.String),
  files: Schema.Array(LoomFileSchema)
})
export type GetEntrySourceInput = typeof GetEntrySourceInputSchema.Type

export const GetPageHtmlInputSchema = Schema.Struct({ entry: Schema.String })
export type GetPageHtmlInput = typeof GetPageHtmlInputSchema.Type

export const GetExportOrderInputSchema = Schema.Struct({ source: Schema.String })
export type GetExportOrderInput = typeof GetExportOrderInputSchema.Type

export const IsSketchInputSchema = Schema.Struct({ path: Schema.String })
export type IsSketchInput = typeof IsSketchInputSchema.Type

export const IsLoomFileInputSchema = Schema.Struct({ path: Schema.String })
export type IsLoomFileInput = typeof IsLoomFileInputSchema.Type
