import { Schema } from "effect"

export const ExportsSchema = Schema.Record(Schema.String, Schema.String)
export type Exports = typeof ExportsSchema.Type

export const ComponentPackageSchema = Schema.Struct({ exports: ExportsSchema })
export type ComponentPackage = typeof ComponentPackageSchema.Type

export const MapPathToRecipeFileInputSchema = Schema.Struct({ path: Schema.String })
export type MapPathToRecipeFileInput = typeof MapPathToRecipeFileInputSchema.Type

export const MapSourceToImportsInputSchema = Schema.Struct({ path: Schema.String, source: Schema.String })
export type MapSourceToImportsInput = typeof MapSourceToImportsInputSchema.Type

export const RenamesSchema = Schema.Record(Schema.String, Schema.String)
export type Renames = typeof RenamesSchema.Type

export const MapSourceToRecipeSourceInputSchema = Schema.Struct({
  path: Schema.String,
  source: Schema.String,
  renames: RenamesSchema
})
export type MapSourceToRecipeSourceInput = typeof MapSourceToRecipeSourceInputSchema.Type

export const MapSourcesToRenamesInputSchema = Schema.Struct({ sources: Schema.Record(Schema.String, Schema.String) })
export type MapSourcesToRenamesInput = typeof MapSourcesToRenamesInputSchema.Type

export const GetRecipeCollisionsInputSchema = Schema.Struct({ paths: Schema.Array(Schema.String) })
export type GetRecipeCollisionsInput = typeof GetRecipeCollisionsInputSchema.Type

export const WriteRecipeOptionsSchema = Schema.Struct({ dir: Schema.String, overwrite: Schema.Boolean })
export type WriteRecipeOptions = typeof WriteRecipeOptionsSchema.Type
