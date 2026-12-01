import { Schema } from "effect"
import { SpecimenSchema } from "../../platform/platforms/platforms.schema.ts"

export const InstallationPlatformSchema = Schema.Literals(["terminal", "ios", "android"])
export type InstallationPlatform = typeof InstallationPlatformSchema.Type

export const InstallationTargetSchema = Schema.Struct({
  component: Schema.String,
  module: Schema.String,
  specimen: SpecimenSchema
})
export type InstallationTarget = typeof InstallationTargetSchema.Type

export const GetInstallationInputSchema = Schema.Struct({
  id: Schema.String,
  platform: InstallationPlatformSchema,
  target: Schema.optionalKey(InstallationTargetSchema)
})
export type GetInstallationInput = typeof GetInstallationInputSchema.Type

export const GetReactInstallationInputSchema = Schema.Struct({
  id: Schema.String,
  platform: Schema.Literals(["web", "terminal", "ios", "android"]),
  specimen: Schema.optionalKey(SpecimenSchema)
})
export type GetReactInstallationInput = typeof GetReactInstallationInputSchema.Type

export const InstallationSchema = Schema.Struct({
  command: Schema.String,
  importLine: Schema.String,
  usage: Schema.String,
  packages: Schema.Array(Schema.String)
})
export type Installation = typeof InstallationSchema.Type
