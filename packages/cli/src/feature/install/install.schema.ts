import { Schema } from "effect"
import { PackageManagerSchema, RendererSchema } from "../../platform/config/config.schema.ts"

export const GetPackageManagerInputSchema = Schema.Struct({
  configured: Schema.optionalKey(PackageManagerSchema),
  lockfiles: Schema.Array(Schema.String),
  userAgent: Schema.optionalKey(Schema.String)
})
export type GetPackageManagerInput = typeof GetPackageManagerInputSchema.Type

export const GetReleaseInputSchema = Schema.Struct({ componentsSpecifier: Schema.String })
export type GetReleaseInput = typeof GetReleaseInputSchema.Type

export const GetInstallCommandsInputSchema = Schema.Struct({
  packageManager: PackageManagerSchema,
  release: Schema.String,
  renderer: RendererSchema
})
export type GetInstallCommandsInput = typeof GetInstallCommandsInputSchema.Type

export const InstallOptionsSchema = Schema.Struct({
  dryRun: Schema.Boolean,
  packageManager: Schema.Option(PackageManagerSchema),
  renderer: RendererSchema
})

export const GetWeftConfigInputSchema = Schema.Struct({ renderer: RendererSchema })
export type GetWeftConfigInput = typeof GetWeftConfigInputSchema.Type
export type InstallOptions = typeof InstallOptionsSchema.Type
