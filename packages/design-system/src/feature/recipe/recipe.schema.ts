import { Schema } from "effect"

export const IsRecipeDefinitionInputSchema = Schema.Struct({ value: Schema.Unknown })
export type IsRecipeDefinitionInput = typeof IsRecipeDefinitionInputSchema.Type
