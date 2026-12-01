import { Schema } from "effect"
import { AreaSchema, SystemPageIdSchema } from "./system.schema.ts"

export const PageSchema = Schema.Struct({
  id: Schema.String,
  area: AreaSchema,
  section: Schema.String,
  title: Schema.String,
  lead: Schema.String,
  kit: Schema.optionalKey(Schema.String),
  recipe: Schema.optionalKey(Schema.String),
  recipeFile: Schema.optionalKey(Schema.String),
  webRecipe: Schema.optionalKey(Schema.String),
  webRecipeFile: Schema.optionalKey(Schema.String),
  loom: Schema.optionalKey(Schema.String),
  loomFile: Schema.optionalKey(Schema.String),
  react: Schema.optionalKey(Schema.Struct({ file: Schema.String, source: Schema.String })),
  reactTui: Schema.optionalKey(Schema.Struct({ file: Schema.String, source: Schema.String })),
  reactNative: Schema.optionalKey(Schema.Struct({ file: Schema.String, source: Schema.String })),
  reactLoom: Schema.optionalKey(Schema.Struct({ file: Schema.String, source: Schema.String })),
  system: Schema.optionalKey(SystemPageIdSchema)
})
export type Page = typeof PageSchema.Type
