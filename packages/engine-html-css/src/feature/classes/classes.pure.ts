import type { Recipe } from "@weft/design-system/recipe"
import { isRecipeDefinition } from "@weft/design-system/recipe-predicate"
import { Array, Record } from "effect"
import type { ComposeClassNameInput } from "./classes.schema.ts"
import * as Uncompiled from "./uncompiled.make.ts"

export const getRecipeClasses = <Slot extends string, P>({
  recipe,
  props
}: {
  readonly recipe: Recipe<any, Slot, P, any>
  readonly props: NoInfer<P>
}): { readonly [S in Slot]: string } => {
  if (isRecipeDefinition({ value: recipe })) {
    throw Uncompiled.make((recipe as unknown as { readonly kit: { readonly name: string } }).kit.name)
  }
  const picked = Record.filter(
    Record.fromEntries(Array.map(Record.keys(recipe.variants), (k) => [k, (props as any)?.[k]] as const)),
    (v) => v !== undefined
  )
  return Record.map(recipe.slots as Record<Slot, (p: unknown) => string>, (fn) => fn(picked)) as {
    readonly [S in Slot]: string
  }
}

export const composeClassName = ({ parts }: ComposeClassNameInput): string =>
  Array.filter(parts, (part): part is string => part !== undefined && part !== "").join(" ")
