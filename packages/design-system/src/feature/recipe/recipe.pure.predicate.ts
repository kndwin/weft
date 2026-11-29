import { Predicate } from "effect"
import type { IsRecipeDefinitionInput } from "./recipe.schema.ts"

export const isRecipeDefinition = ({ value }: IsRecipeDefinitionInput): boolean =>
  Predicate.isObject(value) && (value as { "~weft"?: unknown })["~weft"] === "Recipe"
