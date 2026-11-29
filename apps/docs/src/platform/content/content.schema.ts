import { Schema } from "effect"
import { SystemPageIdSchema } from "./system.schema.ts"

export const PageSchema = Schema.Struct({
  id: Schema.String,
  section: Schema.Literals([
    "Getting started",
    "Components",
    "Templates",
    "Foundations",
    "Design system",
    "CSS engine",
    "Engine targets"
  ]),
  title: Schema.String,
  lead: Schema.String,
  kit: Schema.optionalKey(Schema.String),
  recipe: Schema.optionalKey(Schema.String),
  recipeFile: Schema.optionalKey(Schema.String),
  webRecipe: Schema.optionalKey(Schema.String),
  webRecipeFile: Schema.optionalKey(Schema.String),
  system: Schema.optionalKey(SystemPageIdSchema)
})
export type Page = typeof PageSchema.Type
