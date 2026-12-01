import { Schema } from "effect"
import { PageSchema } from "../../platform/content/content.schema.ts"
import { PlatformSchema } from "../../platform/platforms/platforms.schema.ts"
import { InstallationTargetSchema } from "./installation.schema.ts"

export const GetInstallationSectionInputSchema = Schema.Struct({
  page: PageSchema,
  platform: Schema.optionalKey(PlatformSchema),
  target: Schema.optionalKey(InstallationTargetSchema),
  recipes: Schema.optionalKey(Schema.Boolean)
})
export type GetInstallationSectionInput = typeof GetInstallationSectionInputSchema.Type

export const GetLoomSectionInputSchema = Schema.Struct({ page: PageSchema })
export type GetLoomSectionInput = typeof GetLoomSectionInputSchema.Type
