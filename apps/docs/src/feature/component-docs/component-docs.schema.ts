import { Schema } from "effect"
import { PageSchema } from "../../platform/content/content.schema.ts"
import { PlatformSchema, RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { InstallationTargetSchema } from "./installation.schema.ts"

export const GetInstallationSectionInputSchema = Schema.Struct({
  page: PageSchema,
  platform: Schema.optionalKey(PlatformSchema),
  target: Schema.optionalKey(InstallationTargetSchema),
  recipes: Schema.optionalKey(Schema.Boolean),
  renderer: Schema.optionalKey(RendererSchema)
})
export type GetInstallationSectionInput = typeof GetInstallationSectionInputSchema.Type

export const GetLoomSectionInputSchema = Schema.Struct({
  page: PageSchema,
  renderer: Schema.optionalKey(RendererSchema)
})
export type GetLoomSectionInput = typeof GetLoomSectionInputSchema.Type
