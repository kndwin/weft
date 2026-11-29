import { Array } from "effect"
import { mapPathToRecipeFile } from "./recipe.pure.map.ts"
import type { GetRecipeCollisionsInput } from "./recipe.schema.ts"

export const getRecipeCollisions = ({ paths }: GetRecipeCollisionsInput): ReadonlyArray<string> =>
  Array.filter(
    Array.dedupe(Array.map(Array.dedupe(paths), (path) => mapPathToRecipeFile({ path }))),
    (target) => Array.filter(Array.dedupe(paths), (path) => mapPathToRecipeFile({ path }) === target).length > 1
  )
