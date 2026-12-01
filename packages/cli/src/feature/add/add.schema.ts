import { Schema } from "effect"
import { PlatformSchema } from "../../platform/config/config.schema.ts"
import { ExportsSchema } from "../../platform/recipe/recipe.schema.ts"

export const GetComponentPathInputSchema = Schema.Struct({
  exports: ExportsSchema,
  name: Schema.String,
  platform: PlatformSchema
})
export type GetComponentPathInput = typeof GetComponentPathInputSchema.Type

export const GetComponentNamesInputSchema = Schema.Struct({ exports: ExportsSchema, platform: PlatformSchema })
export type GetComponentNamesInput = typeof GetComponentNamesInputSchema.Type

export const GetImportLineInputSchema = Schema.Struct({
  dir: Schema.String,
  path: Schema.String,
  source: Schema.String
})
export type GetImportLineInput = typeof GetImportLineInputSchema.Type

export const GetPlatformDirInputSchema = Schema.Struct({
  dir: Schema.String,
  platform: PlatformSchema,
  platforms: Schema.Array(PlatformSchema)
})
export type GetPlatformDirInput = typeof GetPlatformDirInputSchema.Type

export const GetPlatformPackagesInputSchema = Schema.Struct({ platform: PlatformSchema })
export type GetPlatformPackagesInput = typeof GetPlatformPackagesInputSchema.Type

export const AddOptionsSchema = Schema.Struct({
  names: Schema.Array(Schema.String),
  dir: Schema.String,
  overwrite: Schema.Boolean,
  loom: Schema.Boolean,
  platforms: Schema.Array(PlatformSchema)
})
export type AddOptions = typeof AddOptionsSchema.Type

export const GetLoomPathInputSchema = Schema.Struct({ path: Schema.String })
export type GetLoomPathInput = typeof GetLoomPathInputSchema.Type
