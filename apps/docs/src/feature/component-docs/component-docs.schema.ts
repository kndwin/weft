import { Schema } from "effect"
import { PageSchema } from "../../platform/content/content.schema.ts"
import { PlatformSchema, RendererSchema, SpecimenSchema } from "../../platform/platforms/platforms.schema.ts"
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

export const GetLoomEmbedInputSchema = Schema.Struct({ page: PageSchema, renderer: RendererSchema })
export type GetLoomEmbedInput = typeof GetLoomEmbedInputSchema.Type

export const LoomEmbedSchema = Schema.Struct({ title: Schema.String, scenarios: Schema.Array(Schema.String) })
export type LoomEmbed = typeof LoomEmbedSchema.Type

export const GetReactSectionInputSchema = Schema.Struct({
  page: PageSchema,
  platform: Schema.optionalKey(PlatformSchema),
  specimen: Schema.optionalKey(SpecimenSchema),
  recipes: Schema.optionalKey(Schema.Array(Schema.Struct({ name: Schema.String, code: Schema.String }))),
  usage: Schema.optionalKey(Schema.String)
})
export type GetReactSectionInput = typeof GetReactSectionInputSchema.Type

export const SourceFileSchema = Schema.Struct({ file: Schema.String, source: Schema.String })
export type SourceFile = typeof SourceFileSchema.Type
